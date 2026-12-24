/**
 * MinIO helpers for the fast image seeder.
 *
 * Wraps the shared client from `platform/storage/client.js` with a small
 * concurrency limiter so many object PUTs can be issued without exhausting
 * sockets.
 */

const { bucketName, initBucket, minioClient } = require('../../platform/storage/client');

/** Initialize the configured storage bucket and return its name. */
async function ensureBucket() {
  await initBucket();
  return bucketName;
}

const TRANSIENT_ERROR_CODES = new Set([
  'ECONNRESET',
  'ECONNREFUSED',
  'EPIPE',
  'ETIMEDOUT',
  'EAI_AGAIN',
  'ENOTFOUND',
  'ERR_SOCKET_CONNECTION_TIMEOUT',
  'ERR_STREAM_PREMATURE_CLOSE',
]);

/** Recognize storage failures that may succeed when retried. */
function isTransientStorageError(error) {
  const code = error?.code || error?.cause?.code;
  if (TRANSIENT_ERROR_CODES.has(code)) {
    return true;
  }

  const statusCode = error?.statusCode ?? error?.status;
  if (typeof statusCode === 'number' && statusCode >= 500) {
    return true;
  }

  return /socket hang up|econnreset|timed out|premature close|connection reset/i.test(
    String(error?.message || '')
  );
}

/** Wait for the requested delay before retrying a storage operation. */
function defaultSleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Retry an object-storage call on transient network/5xx failures (for example
 * an R2 connection reset partway through a long seed run).
 */
async function withStorageRetry(
  task,
  { maxAttempts = 5, baseDelayMs = 500, sleep = defaultSleep } = {}
) {
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await task(attempt);
    } catch (error) {
      lastError = error;
      if (attempt >= maxAttempts || !isTransientStorageError(error)) {
        throw error;
      }
      await sleep(baseDelayMs * 2 ** (attempt - 1));
    }
  }
  throw lastError;
}

/**
 * Upload image bytes with their content type through the storage retry helper and return object
 * metadata.
 */
async function putObject(objectKey, buffer, contentType, retryOptions = {}) {
  await withStorageRetry(
    () =>
      minioClient.putObject(bucketName, objectKey, buffer, buffer.length, {
        'Content-Type': contentType,
      }),
    retryOptions
  );
  return { objectKey, size: buffer.length };
}

/**
 * Remove many objects, de-duplicated and chunked (MinIO recommends ≤1000/call).
 */
async function removeObjectsInChunks(objectKeys, { chunkSize = 1000, ...retryOptions } = {}) {
  const unique = Array.from(new Set(objectKeys)).filter(Boolean);

  for (let index = 0; index < unique.length; index += chunkSize) {
    await withStorageRetry(
      () => minioClient.removeObjects(bucketName, unique.slice(index, index + chunkSize)),
      retryOptions
    );
  }

  return unique.length;
}

/**
 * Create a promise limiter that runs at most `concurrency` tasks at a time.
 * @param {number} concurrency
 * @returns {(task: () => Promise<*>) => Promise<*>}
 */
function createLimiter(concurrency) {
  let active = 0;
  const queue = [];

  /** Release one upload slot and start the next queued storage task when available. */
  function next() {
    active -= 1;
    const run = queue.shift();
    if (run) {
      run();
    }
  }

  /** Queue the storage task until a concurrency slot is available and return its result promise. */
  return function limit(task) {
    return new Promise((resolve, reject) => {
      /** Execute the storage task and release its concurrency slot whether it succeeds or fails. */
      const run = () => {
        active += 1;
        return Promise.resolve().then(task).then(resolve, reject).finally(next);
      };

      if (active < concurrency) {
        run();
      } else {
        queue.push(run);
      }
    });
  };
}

module.exports = {
  bucketName,
  createLimiter,
  ensureBucket,
  isTransientStorageError,
  putObject,
  removeObjectsInChunks,
  withStorageRetry,
};

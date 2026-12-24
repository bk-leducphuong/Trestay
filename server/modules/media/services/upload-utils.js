const ApiError = require('@shared/ApiError');

/** Reject an upload request that does not contain a file. */
function requireFile(file, code = 'NO_FILE_PROVIDED') {
  if (!file || !file.buffer) {
    throw new ApiError(400, code, 'No file provided');
  }
}

/**
 * Limit an optional original filename to 255 characters for storage metadata; return null when
 * absent.
 */
function safeFilename(name) {
  return name ? String(name).slice(0, 255) : null;
}

/**
 * Run async work over `items` with a bounded number of workers. Workers stop
 * on the first error, but the promise waits for every in-flight worker to
 * settle before rejecting so callers can safely clean up partial uploads.
 */
async function mapLimit(items, limit, mapper) {
  const results = new Array(items.length);
  const errors = [];
  let cursor = 0;

  /**
   * Consume pending uploads concurrently into their original result positions; stop this worker
   * after its first error.
   */
  async function run() {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;

      try {
        results[index] = await mapper(items[index], index);
      } catch (error) {
        errors.push(error);
        return;
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));

  if (errors.length > 0) {
    throw errors[0];
  }

  return results;
}

module.exports = { mapLimit, requireFile, safeFilename };

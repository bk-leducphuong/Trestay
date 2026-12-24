const { Queue } = require('bullmq');

const config = require('@platform/queues');
const logger = require('@platform/logging');

/**
 * Analytics ingestion queue.
 *
 * Producers batch events in-process and enqueue one job per flush; the worker
 * bulk-inserts the rows into MySQL. Keeping this off the request path is
 * deliberate: a synchronous insert per search/view saturated the API's database
 * pool and turned the read path into a queue (see the P7 endurance report).
 */
const ANALYTICS_INGESTION_QUEUE = 'analyticsIngestion';

let queue = null;

/** Lazily create and reuse the BullMQ queue for analytics jobs. */
function getIngestionQueue() {
  if (!queue) {
    queue = new Queue(ANALYTICS_INGESTION_QUEUE, {
      connection: config.connection,
      defaultJobOptions: config.defaultJobOptions,
    });
    queue.on('error', (error) =>
      logger.error(
        { error: error.message, queue: ANALYTICS_INGESTION_QUEUE },
        'Analytics ingestion queue error'
      )
    );
  }

  return queue;
}

/** Skip empty batches; queue buffered search logs and hotel views for background ingestion. */
async function enqueueIngestionBatch(batch) {
  const searchLogs = Array.isArray(batch?.searchLogs) ? batch.searchLogs.length : 0;
  const viewEvents = Array.isArray(batch?.viewEvents) ? batch.viewEvents.length : 0;
  if (searchLogs + viewEvents === 0) return null;

  return getIngestionQueue().add('ingest', batch, {
    removeOnComplete: true,
    removeOnFail: 1000,
  });
}

/**
 * Clear and close the shared analytics-ingestion queue, tolerating an already-closed
 * connection.
 */
async function closeIngestionQueue() {
  if (!queue) return;
  const current = queue;
  queue = null;
  try {
    await current.close();
  } catch {
    // Already closed.
  }
}

module.exports = {
  ANALYTICS_INGESTION_QUEUE,
  closeIngestionQueue,
  enqueueIngestionBatch,
  getIngestionQueue,
};

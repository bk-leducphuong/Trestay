const { Worker } = require('bullmq');
const config = require('@platform/queues');
const logger = require('@platform/logging');
const { toUser } = require('@platform/realtime/publisher');
const holdService = require('../services/hold.service');

const queueName = 'holdExpiry';

/** Notify the hold owner through their private realtime room after the hold expires. */
async function publishHoldExpired(hold) {
  if (!hold?.userId) return;
  await toUser(
    hold.userId,
    'hold:expired',
    {
      type: 'hold:expired',
      holdId: hold.holdId,
      userId: hold.userId,
      hotelId: hold.hotelId,
      checkInDate: hold.checkInDate,
      checkOutDate: hold.checkOutDate,
      expiredAt: hold.expiredAt,
    },
    { eventId: `hold-expired-${hold.holdId}` }
  );
}

/** Expire a specific due hold or scan a batch of expired holds, then notify the affected users. */
async function processHoldExpiryJob(job) {
  if (job.name === 'expire-hold') {
    const hold = await holdService.expireHoldIfDue(job.data?.holdId);
    if (hold) await publishHoldExpired(hold);
    return hold;
  }

  if (job.name !== 'scan-expired-holds') {
    throw new Error(`Unknown hold expiry job: ${job.name}`);
  }

  const limit = parseInt(process.env.HOLD_EXPIRY_SCAN_LIMIT || '100', 10);
  const result = await holdService.releaseExpiredHolds({ limit });

  await Promise.all(result.expiredHolds.map(publishHoldExpired));

  return result;
}

/**
 * Build the hold-expiry BullMQ worker.
 *
 * A Worker opens a Redis connection on construction, so this is a factory
 * rather than a module-level singleton: only the worker process (workers/index.js)
 * should build it. Importing the booking module must not start consuming jobs.
 */
function createHoldExpiryWorker() {
  const worker = new Worker(queueName, processHoldExpiryJob, {
    ...config.workerOptions,
    concurrency: parseInt(process.env.BULLMQ_HOLD_EXPIRY_CONCURRENCY || '2', 10),
  });

  worker.name = queueName;

  worker.on('completed', (job, result) => {
    logger.info(
      {
        jobId: job.id,
        processed: result?.processed,
        released: result?.released,
      },
      `Hold expiry job completed: ${job.id}`
    );
  });

  worker.on('failed', (job, err) => {
    logger.error(
      {
        jobId: job?.id,
        error: err.message,
        attemptsMade: job?.attemptsMade,
      },
      `Hold expiry job failed: ${job?.id} - ${err.message}`
    );
  });

  worker.on('error', (err) => {
    logger.error('Hold expiry worker error:', err);
  });

  return worker;
}

module.exports = { createHoldExpiryWorker, processHoldExpiryJob };

const { Queue } = require('bullmq');
const config = require('@platform/queues');
const logger = require('@platform/logging');

const holdExpiryQueue = new Queue('holdExpiry', {
  connection: config.connection,
  defaultJobOptions: {
    ...config.defaultJobOptions,
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 10000,
    },
  },
});

holdExpiryQueue.on('error', (error) => {
  logger.error('Hold expiry queue error:', error);
});

/** Register the recurring temporary-hold expiry scan using the configured interval. */
async function scheduleHoldExpiryScanner() {
  const every = parseInt(process.env.HOLD_EXPIRY_SCAN_INTERVAL_MS || '30000', 10);

  return holdExpiryQueue.add(
    'scan-expired-holds',
    {},
    {
      jobId: 'hold-expiry-scanner',
      repeat: { every },
      removeOnComplete: true,
      removeOnFail: {
        age: 86400,
      },
    }
  );
}

/**
 * Expire a single hold promptly at its deadline. The repeating scanner remains
 * the safety net for missed jobs or direct database updates.
 */
async function scheduleHoldExpiry(holdId, expiresAt) {
  if (!holdId) return null;
  const delay = Math.max(0, new Date(expiresAt).getTime() - Date.now());

  return holdExpiryQueue.add(
    'expire-hold',
    { holdId },
    {
      jobId: `expire-hold-${holdId}`,
      delay,
      removeOnComplete: true,
      removeOnFail: {
        age: 86400,
      },
    }
  );
}

module.exports = holdExpiryQueue;
module.exports.scheduleHoldExpiryScanner = scheduleHoldExpiryScanner;
module.exports.scheduleHoldExpiry = scheduleHoldExpiry;

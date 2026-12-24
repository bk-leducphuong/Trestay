const logger = require('@platform/logging');

/**
 * Notification metrics. Labels stay bounded (consumer/channel/outcome); no user
 * IDs, booking IDs, addresses or event IDs are used as labels.
 */
function metrics() {
  // Lazy to avoid pulling prom-client into scripts that only render templates.
  return require('@platform/metrics').getMetrics();
}

/** Increment the notification-event counter by consumer and outcome, isolating metric failures. */
function recordEvent(consumer, outcome) {
  try {
    metrics().notificationEvents.inc({ consumer: String(consumer || 'unknown'), outcome });
  } catch (error) {
    logger.debug({ error: error.message }, 'Failed to record notification event metric');
  }
}

/** Increment the notification-delivery counter by channel and status, isolating metric failures. */
function recordDelivery(channel, status) {
  try {
    metrics().notificationDeliveries.inc({ channel: String(channel || 'unknown'), status });
  } catch (error) {
    logger.debug({ error: error.message }, 'Failed to record notification delivery metric');
  }
}

/** Update the gauge for outstanding notification work without failing delivery on metric errors. */
function setOutstanding(count) {
  try {
    metrics().notificationOutstanding.set(Number(count) || 0);
  } catch (error) {
    logger.debug({ error: error.message }, 'Failed to record notification outstanding metric');
  }
}

module.exports = { recordDelivery, recordEvent, setOutstanding };

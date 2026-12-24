const logger = require('@platform/logging');

/**
 * Outbound notifications to administrators (called from other modules).
 */

function broadcastSystemAlert(namespace, alertData) {
  namespace.to('administrators').emit('system:alert', alertData);
  logger.warn('Broadcasted system alert to admins', alertData);
}

/** Broadcast the latest system metrics to admin sockets subscribed to the metrics room. */
function sendMetricsUpdate(namespace, metrics) {
  namespace.to('system_metrics').emit('system:metricsUpdate', metrics);
}

/** Broadcast a log entry to admin sockets subscribed to the log room. */
function sendLogEntry(namespace, logEntry) {
  namespace.to('system_logs').emit('logs:entry', logEntry);
}

module.exports = { broadcastSystemAlert, sendMetricsUpdate, sendLogEntry };

const webhookEventLogRepository = require('../repositories/webhook_event_log.repository');

/**
 * Webhook event log facade used by the Stripe webhook edge (idempotency +
 * audit trail) and re-exported by the payment module's public interface.
 */
module.exports = {
  /** Claim the Stripe webhook event through the persistent event log before processing it. */
  claim: (event) => webhookEventLogRepository.claim(event),
  /** Look up the saved processing state for the provider webhook event ID. */
  findByEventId: (eventId) => webhookEventLogRepository.findByEventId(eventId),
  /** Create the persistent processing record for a webhook event. */
  create: (data) => webhookEventLogRepository.create(data),
  /** Persist the webhook event’s processing status and optional error message. */
  updateStatus: (eventId, status, errorMessage) =>
    webhookEventLogRepository.updateStatus(eventId, status, errorMessage),
};

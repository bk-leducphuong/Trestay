const { payment_outbox: Outbox } = require('@platform/database');

module.exports = {
  /** Insert a durable event once per event key, forwarding the caller’s transaction options. */
  async record(eventKey, eventType, payload, options = {}) {
    return Outbox.findOrCreate({
      where: { event_key: eventKey },
      defaults: { event_type: eventType, payload },
      ...options,
    });
  },
  /** Load the oldest undelivered outbox events up to the requested batch limit. */
  pending(limit = 100) {
    return Outbox.findAll({ where: { delivered_at: null }, order: [['created_at', 'ASC']], limit });
  },
  /** Mark the outbox event delivered with the current timestamp. */
  delivered(id) {
    return Outbox.update({ delivered_at: new Date() }, { where: { id } });
  },
};

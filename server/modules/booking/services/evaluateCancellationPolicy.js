const { evaluateSnapshot } = require('../rules/cancellation-policy');

/**
 * Evaluate the booking’s cancellation terms to determine eligibility, fees, and the refundable
 * amount.
 */
async function evaluateBookingCancellationPolicy(booking, now = new Date()) {
  return evaluateSnapshot(booking.toJSON ? booking.toJSON() : booking, now);
}

module.exports = { evaluateBookingCancellationPolicy };

const lookups = require('../repositories/recipient-lookups');

const PAYABLE_BOOKING_STATUSES = new Set(['pending', 'pending_payment', 'payment_failed']);

/** Trim optional text and shorten it to the display limit with an ellipsis. */
function truncate(value, max = 100) {
  if (!value) return null;
  const text = String(value).trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max)}...`;
}

/** Resolve a notification recipient by local user ID, returning null when no ID is provided. */
async function recipient(userId) {
  if (!userId) return null;
  return lookups.getUserRecipient(userId);
}

/** Resolve the hotel’s recipient IDs and discard users without a deliverable recipient record. */
async function hotelRecipients(hotelId) {
  const ids = await lookups.resolveHotelRecipients(hotelId);
  const recipients = await Promise.all(ids.map((id) => lookups.getUserRecipient(id)));
  return recipients.filter(Boolean);
}

module.exports = { PAYABLE_BOOKING_STATUSES, hotelRecipients, recipient, truncate };

const logger = require('@platform/logging');
const holdService = require('./services/hold.service');
const holdExpiryQueue = require('./jobs/holdExpiry.queue');

/**
 * Resolve the local user ID from the session or authenticated request, supporting both ID field
 * names.
 */
function getSessionUserId(req) {
  return req.session?.user?.id || req.session?.user?.user_id || req.user?.id || req.user?.user_id;
}

/**
 * POST /api/hold
 * Create a temporary room hold (locks rooms while user completes payment)
 */
const createHold = async (req, res) => {
  const userId = getSessionUserId(req);
  const { hotelId, checkInDate, checkOutDate, numberOfGuests, rooms, currency } = req.body;

  const result = await holdService.createHold({
    userId,
    hotelId,
    checkInDate,
    checkOutDate,
    numberOfGuests: numberOfGuests ?? 1,
    rooms,
    currency,
  });

  // Best-effort prompt expiry; the repeating scanner is the fallback if the
  // queue is temporarily unavailable.
  await holdExpiryQueue.scheduleHoldExpiry(result.holdId, result.expiresAt).catch((error) => {
    logger.warn(
      { holdId: result.holdId, error: error.message },
      'Failed to schedule hold expiry job'
    );
  });

  res.status(201).json({
    data: result,
  });
};

/**
 * GET /api/hold
 * Get active holds for the authenticated user
 */
const getMyHolds = async (req, res) => {
  const userId = getSessionUserId(req);
  const holds = await holdService.getActiveHoldsByUser(userId);
  res.status(200).json({
    data: holds,
  });
};

/**
 * GET /api/hold/:holdId
 * Get a single hold by ID (must own the hold)
 */
const getHoldById = async (req, res) => {
  const userId = getSessionUserId(req);
  const { holdId } = req.params;
  const hold = await holdService.getHold(holdId, userId);
  res.status(200).json({
    data: hold,
  });
};

/**
 * DELETE /api/hold/:holdId
 * Release a hold (cancel checkout)
 */
const releaseHold = async (req, res) => {
  const userId = getSessionUserId(req);
  const { holdId } = req.params;
  const result = await holdService.releaseHold(holdId, userId, 'released');
  res.status(200).json({
    data: result,
  });
};

module.exports = {
  createHold,
  getMyHolds,
  getHoldById,
  releaseHold,
};

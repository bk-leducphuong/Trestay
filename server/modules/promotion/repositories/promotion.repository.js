const { Op, Transaction } = require('sequelize');

const {
  Bookings,
  Hotels,
  PromotionRedemptions,
  PromotionRooms,
  PromotionUserUsage,
  Promotions,
  Rooms,
  Users,
} = require('@platform/database');

/**
 * Promotion persistence. Sequelize access stays in this repository; the rest of
 * the module works with plain objects.
 */

function toPlain(value) {
  return value && typeof value.toJSON === 'function' ? value.toJSON() : value;
}

/** Build the related-model includes used when reading promotion records. */
function promotionInclude() {
  return [
    {
      model: PromotionRooms,
      as: 'promotionRooms',
      attributes: ['room_id'],
      required: false,
    },
  ];
}

/**
 * Build the active-window filter with an inclusive start, exclusive end, and support for
 * open-ended dates.
 */
function dateWindowWhere(fieldStart, fieldEnd, now) {
  return {
    [Op.and]: [
      {
        [Op.or]: [{ [fieldStart]: null }, { [fieldStart]: { [Op.lte]: now } }],
      },
      {
        [Op.or]: [{ [fieldEnd]: null }, { [fieldEnd]: { [Op.gt]: now } }],
      },
    ],
  };
}

/** Load active automatic promotions within their booking windows for the selected hotels. */
async function findAutomaticForHotels(hotelIds, { now = new Date(), checkIn, checkOut } = {}) {
  if (!Array.isArray(hotelIds) || hotelIds.length === 0) return [];

  const where = {
    hotel_id: { [Op.in]: hotelIds },
    mode: 'automatic',
    status: 'active',
    ...dateWindowWhere('booking_starts_at', 'booking_ends_at', now),
  };

  if (checkIn && checkOut) {
    where[Op.and] = [
      ...(where[Op.and] || []),
      { [Op.or]: [{ stay_starts_on: null }, { stay_starts_on: { [Op.lte]: checkOut } }] },
      { [Op.or]: [{ stay_ends_on: null }, { stay_ends_on: { [Op.gte]: checkIn } }] },
    ];
  }

  const rows = await Promotions.findAll({
    where,
    include: promotionInclude(),
    order: [
      ['id', 'ASC'],
      [{ model: PromotionRooms, as: 'promotionRooms' }, 'room_id', 'ASC'],
    ],
  });

  return rows.map(toPlain);
}

/** Load matching promotion records by hotel and code. */
async function findByHotelAndCode(hotelId, normalizedCode, { excludeId = null } = {}) {
  if (!hotelId || !normalizedCode) return null;
  const where = {
    hotel_id: hotelId,
    normalized_code: normalizedCode,
  };
  if (excludeId) where.id = { [Op.ne]: excludeId };

  const row = await Promotions.findOne({ where });
  return toPlain(row);
}

/** Find an active promotion matching the normalized code and requested scope. */
async function findActiveCode(hotelId, normalizedCode) {
  if (!hotelId || !normalizedCode) return null;
  const row = await Promotions.findOne({
    where: {
      hotel_id: hotelId,
      mode: 'code',
      normalized_code: normalizedCode,
      status: 'active',
    },
    include: promotionInclude(),
  });
  return toPlain(row);
}

/**
 * Load the promotion record by ID, returning null when no row matches. Forward query options
 * such as the caller’s transaction.
 */
async function findById(promotionId, options = {}) {
  const row = await Promotions.findByPk(promotionId, {
    include: promotionInclude(),
    ...options,
  });
  return row ? toPlain(row) : null;
}

/** Load and lock the promotion row inside the supplied transaction. */
async function findByIdForUpdate(promotionId, { transaction } = {}) {
  const row = await Promotions.findByPk(promotionId, {
    transaction,
    lock: Transaction.LOCK.UPDATE,
    include: promotionInclude(),
  });
  return row ? toPlain(row) : null;
}

/** List promotion records by hotel. */
async function listByHotel(hotelId, filters = {}, { limit = 20, offset = 0 } = {}) {
  const where = { hotel_id: hotelId };
  if (filters.mode) where.mode = filters.mode;
  if (filters.status) where.status = filters.status;
  if (filters.search) {
    where.name = { [Op.like]: `%${String(filters.search).trim()}%` };
  }

  const result = await Promotions.findAndCountAll({
    where,
    include: promotionInclude(),
    order: [
      ['created_at', 'DESC'],
      ['id', 'ASC'],
    ],
    limit,
    offset,
    distinct: true,
  });

  return { rows: result.rows.map(toPlain), count: result.count };
}

/** Map the promotion payload to database fields and insert it in the supplied transaction. */
async function createPromotion(data, options = {}) {
  const row = await Promotions.create(data, options);
  return toPlain(row);
}

/** Persist promotion changes in the supplied transaction. */
async function updatePromotion(promotionId, data, options = {}) {
  const [count] = await Promotions.update(data, {
    where: { id: promotionId },
    ...options,
  });
  return count;
}

/**
 * Optimistic update for draft editing: only succeeds when the caller's version
 * still matches the persisted row.
 */
async function updateDraftWithVersion(promotionId, expectedVersion, data, options = {}) {
  const [count] = await Promotions.update(
    { ...data, version: Number(expectedVersion) + 1 },
    {
      where: { id: promotionId, version: expectedVersion, status: 'draft' },
      ...options,
    }
  );
  return count;
}

/** Replace the promotion’s restricted-room links with the requested room IDs. */
async function setPromotionRooms(promotionId, roomIds, { transaction } = {}) {
  await PromotionRooms.destroy({ where: { promotion_id: promotionId }, transaction });
  if (!Array.isArray(roomIds) || roomIds.length === 0) return;
  await PromotionRooms.bulkCreate(
    [...new Set(roomIds)].map((roomId) => ({
      promotion_id: promotionId,
      room_id: roomId,
    })),
    { transaction }
  );
}

/** Return matching room IDs that belong to the hotel for scope validation. */
async function findRoomIdsForHotel(hotelId, roomIds) {
  if (!Array.isArray(roomIds) || roomIds.length === 0) return [];
  const rows = await Rooms.findAll({
    where: { id: { [Op.in]: roomIds }, hotel_id: hotelId },
    attributes: ['id'],
  });
  return rows.map((row) => row.id);
}

/** Load the configured timezones for the selected hotels. */
async function findHotelTimezones(hotelIds) {
  if (!Array.isArray(hotelIds) || hotelIds.length === 0) return new Map();
  const rows = await Hotels.findAll({
    where: { id: { [Op.in]: hotelIds } },
    attributes: ['id', 'timezone'],
  });
  return new Map(rows.map((row) => [String(row.id), row.timezone || 'UTC']));
}

/** Read the hotel timezone used to evaluate promotion date restrictions. */
async function findHotelTimezone(hotelId) {
  const row = await Hotels.findByPk(hotelId, { attributes: ['id', 'timezone'] });
  return row?.timezone || 'UTC';
}

// --- Redemptions and usage counters ---

async function findUserUsage(promotionId, buyerId, options = {}) {
  const row = await PromotionUserUsage.findOne({
    where: { promotion_id: promotionId, buyer_id: buyerId },
    ...options,
  });
  return toPlain(row);
}

/** Load and lock the buyer’s promotion-usage row in the current transaction. */
async function findUserUsageForUpdate(promotionId, buyerId, { transaction } = {}) {
  const row = await PromotionUserUsage.findOne({
    where: { promotion_id: promotionId, buyer_id: buyerId },
    transaction,
    lock: Transaction.LOCK.UPDATE,
  });
  return toPlain(row);
}

/** Create the buyer’s initial usage-counter row for the promotion. */
async function createUserUsage(data, options = {}) {
  const row = await PromotionUserUsage.create(data, options);
  return toPlain(row);
}

/** Increase the promotion’s reserved or consumed usage and budget counters. */
async function incrementPromotionCounters(
  promotionId,
  { reserved = 0, redeemed = 0 },
  options = {}
) {
  const values = {};
  if (reserved) values.reserved_count = reserved;
  if (redeemed) values.redeemed_count = redeemed;
  if (Object.keys(values).length === 0) return;
  await Promotions.increment(values, { where: { id: promotionId }, ...options });
}

/** Release the promotion’s reserved or consumed usage and budget counters. */
async function decrementPromotionCounters(
  promotionId,
  { reserved = 0, redeemed = 0 },
  options = {}
) {
  const values = {};
  if (reserved) values.reserved_count = reserved;
  if (redeemed) values.redeemed_count = redeemed;
  if (Object.keys(values).length === 0) return;
  await Promotions.decrement(values, { where: { id: promotionId }, ...options });
}

/** Increase the buyer’s reserved or consumed usage count for the promotion. */
async function incrementUserUsage(
  promotionId,
  buyerId,
  { reserved = 0, redeemed = 0 },
  options = {}
) {
  const values = {};
  if (reserved) values.reserved_count = reserved;
  if (redeemed) values.redeemed_count = redeemed;
  if (Object.keys(values).length === 0) return;
  await PromotionUserUsage.increment(values, {
    where: { promotion_id: promotionId, buyer_id: buyerId },
    ...options,
  });
}

/** Release the buyer’s reserved or consumed usage count for the promotion. */
async function decrementUserUsage(
  promotionId,
  buyerId,
  { reserved = 0, redeemed = 0 },
  options = {}
) {
  const values = {};
  if (reserved) values.reserved_count = reserved;
  if (redeemed) values.redeemed_count = redeemed;
  if (Object.keys(values).length === 0) return;
  await PromotionUserUsage.decrement(values, {
    where: { promotion_id: promotionId, buyer_id: buyerId },
    ...options,
  });
}

/** Insert the booking’s promotion-redemption record in the current transaction. */
async function createRedemption(data, options = {}) {
  const row = await PromotionRedemptions.create(data, options);
  return toPlain(row);
}

/** Load the promotion redemption linked to the booking. */
async function findRedemptionByBookingId(bookingId, options = {}) {
  const row = await PromotionRedemptions.findOne({
    where: { booking_id: bookingId },
    ...options,
  });
  return toPlain(row);
}

/** Load and lock the booking’s promotion-redemption row in the current transaction. */
async function findRedemptionByBookingIdForUpdate(bookingId, { transaction } = {}) {
  const row = await PromotionRedemptions.findOne({
    where: { booking_id: bookingId },
    transaction,
    lock: Transaction.LOCK.UPDATE,
  });
  return toPlain(row);
}

/** Persist the promotion-redemption lifecycle changes in the supplied transaction. */
async function updateRedemption(redemptionId, data, options = {}) {
  const [count] = await PromotionRedemptions.update(data, {
    where: { id: redemptionId },
    ...options,
  });
  return count;
}

/** Load a bounded batch of expired promotion reservations for reconciliation. */
async function findOverdueReservations(now, { limit = 100 } = {}) {
  const rows = await PromotionRedemptions.findAll({
    where: {
      status: 'reserved',
      reservation_expires_at: { [Op.ne]: null, [Op.lte]: now },
    },
    order: [['reservation_expires_at', 'ASC']],
    limit,
  });
  return rows.map(toPlain);
}

/** List redemption history for the promotion with the requested pagination. */
async function listRedemptionsByPromotion(promotionId, { limit = 20, offset = 0 } = {}) {
  const result = await PromotionRedemptions.findAndCountAll({
    where: { promotion_id: promotionId },
    include: [
      {
        model: Bookings,
        as: 'booking',
        attributes: ['id', 'booking_code', 'status', 'check_in_date', 'check_out_date'],
        required: false,
      },
      {
        model: Users,
        as: 'buyer',
        attributes: ['id', 'email', 'first_name', 'last_name'],
        required: false,
      },
    ],
    order: [
      ['created_at', 'DESC'],
      ['id', 'ASC'],
    ],
    limit,
    offset,
  });
  return { rows: result.rows.map(toPlain), count: result.count };
}

module.exports = {
  toPlain,
  findAutomaticForHotels,
  findByHotelAndCode,
  findActiveCode,
  findById,
  findByIdForUpdate,
  listByHotel,
  createPromotion,
  updatePromotion,
  updateDraftWithVersion,
  setPromotionRooms,
  findRoomIdsForHotel,
  findHotelTimezones,
  findHotelTimezone,
  findUserUsage,
  findUserUsageForUpdate,
  createUserUsage,
  incrementPromotionCounters,
  decrementPromotionCounters,
  incrementUserUsage,
  decrementUserUsage,
  createRedemption,
  findRedemptionByBookingId,
  findRedemptionByBookingIdForUpdate,
  updateRedemption,
  findOverdueReservations,
  listRedemptionsByPromotion,
};

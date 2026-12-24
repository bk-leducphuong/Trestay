const { Op } = require('sequelize');

const {
  Bookings,
  BookingRooms,
  Cities,
  Hotels,
  Images,
  Rooms,
  Transactions,
  HotelCancellationRules,
  reviews: Reviews,
} = require('@platform/database');

/**
 * Booking read queries.
 */

/**
 * Build the shared WHERE/include for a buyer's bookings, applying the optional
 * cancelled, review-state and booked-after filters.
 */
function buildBuyerQuery(buyerId, options = {}) {
  const { excludeCancelled = true, status, reviewed, bookedAfter } = options;

  const where = {
    buyer_id: buyerId,
  };

  // `status` is the explicit history view (active/cancelled/all). Fall back to
  // the legacy `excludeCancelled` boolean for older clients that do not send it.
  const view = ['active', 'cancelled', 'all'].includes(status)
    ? status
    : excludeCancelled
      ? 'active'
      : 'all';

  if (view === 'active') {
    where.status = {
      [Op.ne]: 'cancelled',
    };
  } else if (view === 'cancelled') {
    where.status = 'cancelled';
  }

  // Rolling-window trip filter (e.g. bookings made in the last week/month/year).
  if (bookedAfter) {
    where.created_at = { [Op.gte]: bookedAfter };
  }

  let include;

  // Optional filter by review state, using the `Booking.hasMany(reviews)`
  // association. `reviewed: false` keeps bookings whose review row is absent
  // (LEFT JOIN + IS NULL); `reviewed: true` keeps only reviewed bookings.
  if (typeof reviewed === 'boolean') {
    include = [
      {
        model: Reviews,
        as: 'reviews',
        attributes: [],
        required: reviewed === true,
      },
    ];

    if (reviewed === false) {
      where['$reviews.id$'] = null;
    }
  }

  return { where, include };
}

/**
 * Load the buyer’s bookings newest-first using the shared booking filters and optional
 * pagination.
 */
async function findByBuyerId(buyerId, options = {}) {
  const { limit, offset = 0 } = options;
  const { where, include } = buildBuyerQuery(buyerId, options);

  const query = {
    where,
    order: [['created_at', 'DESC']],
  };

  if (include) {
    query.include = include;
    // `limit` + a hasMany include would otherwise make Sequelize wrap the
    // select in a subquery, leaving `$reviews.id$` inside a scope where the
    // reviews join doesn't exist (MySQL: Unknown column 'reviews.id').
    // `reviews.booking_id` is UNIQUE, so a flat join cannot duplicate bookings.
    query.subQuery = false;
  }

  if (typeof limit === 'number') {
    query.limit = limit;
    query.offset = offset;
  }

  return await Bookings.findAll(query);
}

/** Count distinct bookings matching the buyer query so joins do not inflate the total. */
async function countByBuyerId(buyerId, options = {}) {
  const { where, include } = buildBuyerQuery(buyerId, options);

  const query = {
    where,
    distinct: true,
    col: 'id',
  };

  if (include) {
    query.include = include;
  }

  return await Bookings.count(query);
}

/**
 * Load the booking record by ID, returning null when no row matches. Forward query options such
 * as the caller’s transaction.
 */
async function findById(bookingId, options = {}) {
  return await Bookings.findOne({
    where: { id: bookingId },
    ...options,
  });
}

/**
 * Load matching booking records by booking code. Forward query options such as the caller’s
 * transaction.
 */
async function findByBookingCode(bookingCode, options = {}) {
  return await Bookings.findOne({
    where: { booking_code: bookingCode },
    include: options.include || [],
    ...options,
  });
}

/**
 * Load matching booking records by booking code. Forward query options such as the caller’s
 * transaction.
 */
async function findAllByBookingCode(bookingCode, options = {}) {
  return await Bookings.findAll({
    where: { booking_code: bookingCode },
    ...options,
  });
}

/**
 * Find a completed booking matching the confirmation code, buyer, and hotel for review
 * eligibility.
 */
async function findCompletedByCodeAndBuyer({ bookingCode, buyerId, hotelId }) {
  return await Bookings.findOne({
    where: {
      booking_code: bookingCode,
      buyer_id: buyerId,
      hotel_id: hotelId,
      status: 'completed',
    },
  });
}

/**
 * Load a bounded batch of unpaid bookings whose expiry time has passed, oldest first by
 * default.
 */
async function findExpiredPending(options = {}) {
  const { limit = 100, order = [['expires_at', 'ASC']], ...queryOptions } = options;

  return await Bookings.findAll({
    where: {
      status: {
        [Op.in]: ['pending', 'pending_payment'],
      },
      expires_at: {
        [Op.ne]: null,
        [Op.lte]: new Date(),
      },
    },
    limit,
    order,
    ...queryOptions,
  });
}

/** Load the booking with room allocations and transaction details needed by expiry processing. */
async function findExpiryContextById(bookingId, options = {}) {
  return await Bookings.findOne({
    where: { id: bookingId },
    include: [
      {
        model: BookingRooms,
        as: 'bookingRooms',
      },
      {
        model: Transactions,
        as: 'transaction',
      },
    ],
    ...options,
  });
}

/** Load a booking only for its buyer, including room allocations for the guest response. */
async function findByIdAndBuyerId(bookingId, buyerId) {
  return await Bookings.findOne({
    where: {
      id: bookingId,
      buyer_id: buyerId,
    },
    include: [
      {
        model: BookingRooms,
        as: 'bookingRooms',
        include: [{ model: Rooms, as: 'room', attributes: ['id', 'room_name'] }],
      },
      {
        model: Transactions,
        as: 'transaction',
      },
    ],
  });
}

/**
 * Load the buyer’s booking with hotel-local check-in and room context needed to evaluate
 * cancellation.
 */
async function findCancellationContextByIdAndBuyerId(bookingId, buyerId, options = {}) {
  return await Bookings.findOne({
    where: {
      id: bookingId,
      buyer_id: buyerId,
    },
    include: [
      {
        model: Hotels,
        as: 'hotel',
        attributes: ['id', 'timezone', 'check_in_time'],
      },
      {
        model: BookingRooms,
        as: 'bookingRooms',
        attributes: ['room_id', 'quantity', 'subtotal', 'total_price'],
        required: false,
      },
    ],
    ...options,
  });
}

/** Load the hotel’s basic display fields with its city and country associations. */
async function findHotelById(hotelId) {
  return await Hotels.findOne({
    where: { id: hotelId },
    attributes: ['id', 'name', 'city_id'],
    include: [
      {
        model: Cities,
        as: 'city',
        attributes: ['id', 'name'],
        required: false,
      },
      {
        model: Images,
        as: 'images',
        where: { status: 'active' },
        attributes: ['id', 'object_key', 'is_primary', 'display_order'],
        required: false,
      },
    ],
    order: [
      [{ model: Images, as: 'images' }, 'is_primary', 'DESC'],
      [{ model: Images, as: 'images' }, 'display_order', 'ASC'],
    ],
  });
}

/** Load the room ID and display name for booking presentation. */
async function findRoomById(roomId) {
  return await Rooms.findOne({
    where: { id: roomId },
    attributes: ['id', 'room_name'],
  });
}

/** Find an active cancellation rule for the hotel and room, including the hotel-wide fallback. */
async function findCancellationRule(hotelId, roomId) {
  const sequelize = require('@platform/database/connection');

  return await HotelCancellationRules.findOne({
    where: {
      hotel_id: hotelId,
      is_active: true,
      [Op.or]: [{ room_id: roomId }, { room_id: null }],
    },
    order: [
      [sequelize.literal(`CASE WHEN room_id IS NULL THEN 1 ELSE 0 END`), 'ASC'],
      ['updated_at', 'DESC'],
    ],
  });
}

/** Load the booking and its related hotel, location, and room details. */
async function findBookingWithDetails(bookingId) {
  return await Bookings.findOne({
    where: { id: bookingId },
    include: [
      {
        model: Hotels,
        as: 'hotel',
        attributes: ['id', 'name', 'city_id'],
        include: [
          {
            model: Cities,
            as: 'city',
            attributes: ['id', 'name'],
            required: false,
          },
          {
            model: Images,
            as: 'images',
            where: { status: 'active' },
            attributes: ['id', 'object_key', 'is_primary', 'display_order'],
            required: false,
          },
        ],
      },
      {
        model: Rooms,
        as: 'room',
        attributes: ['id', 'room_name'],
      },
    ],
  });
}

/** Load the buyer’s booking with room allocations and transaction details for payment. */
async function findPaymentContextByIdAndBuyerId(bookingId, buyerId, options = {}) {
  return await Bookings.findOne({
    where: {
      id: bookingId,
      buyer_id: buyerId,
    },
    include: [
      {
        model: BookingRooms,
        as: 'bookingRooms',
      },
      {
        model: Transactions,
        as: 'transaction',
      },
    ],
    ...options,
  });
}

/**
 * Load the buyer’s booking by confirmation code with the details used in the guest booking
 * view.
 */
async function findDetailedByBookingCodeAndBuyerId(bookingCode, buyerId, options = {}) {
  return await Bookings.findOne({
    where: {
      booking_code: bookingCode,
      buyer_id: buyerId,
    },
    include: [
      {
        model: BookingRooms,
        as: 'bookingRooms',
        include: [{ model: Rooms, as: 'room', attributes: ['id', 'room_name'] }],
      },
      {
        model: Hotels,
        as: 'hotel',
        attributes: ['id', 'name', 'city_id', 'address'],
        include: [
          {
            model: Images,
            as: 'images',
            where: { status: 'active' },
            attributes: ['id', 'object_key', 'is_primary', 'display_order'],
            required: false,
          },
        ],
      },
      {
        model: Transactions,
        as: 'transaction',
      },
    ],
    ...options,
  });
}

/** Load only the hotel timezone and check-in time needed for cancellation deadlines. */
async function findCancellationHotel(hotelId) {
  return Hotels.findByPk(hotelId, { attributes: ['id', 'timezone', 'check_in_time'] });
}

module.exports = {
  findCancellationHotel,
  findByBuyerId,
  countByBuyerId,
  findById,
  findByBookingCode,
  findAllByBookingCode,
  findCompletedByCodeAndBuyer,
  findExpiredPending,
  findExpiryContextById,
  findByIdAndBuyerId,
  findCancellationContextByIdAndBuyerId,
  findHotelById,
  findRoomById,
  findCancellationRule,
  findBookingWithDetails,
  findPaymentContextByIdAndBuyerId,
  findDetailedByBookingCodeAndBuyerId,
};

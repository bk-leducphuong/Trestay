const { Op } = require('sequelize');

const { Bookings, BookingRooms } = require('@platform/database');
const sequelize = require('@platform/database/connection');

/**
 * Booking write operations (bookings and booking rooms).
 */

async function updateByBookingCode(bookingCode, updateData, options = {}) {
  const [count] = await Bookings.update(updateData, {
    where: { booking_code: bookingCode },
    ...options,
  });
  return count;
}

/** Persist the booking status by ID, forwarding transaction options. */
async function updateStatus(bookingId, status, options = {}) {
  return await Bookings.update(
    { status },
    {
      where: { id: bookingId },
      ...options,
    }
  );
}

/** Advance eligible bookings to checked-in or completed according to the current database date. */
async function updateStatusByDates(buyerId) {
  return await Bookings.update(
    {
      status: sequelize.literal(`CASE
          WHEN (CURRENT_DATE() BETWEEN check_in_date AND check_out_date) THEN 'checked_in'
          WHEN CURRENT_DATE() > check_out_date THEN 'completed'
          ELSE status
          END`),
    },
    {
      where: {
        buyer_id: buyerId,
        status: {
          [Op.in]: ['confirmed', 'checked_in'],
        },
      },
    }
  );
}

/** Insert one room allocation, accepting either camelCase or database-style room fields. */
async function createBookingRoom(roomData, options = {}) {
  return await BookingRooms.create(
    {
      booking_id: roomData.bookingId || roomData.booking_id,
      room_id: roomData.roomId || roomData.room_id,
      quantity: roomData.quantity || 1,
      nightly_price_snapshot: roomData.nightlyPriceSnapshot || roomData.nightly_price_snapshot,
      subtotal: roomData.subtotal || 0,
      total_price: roomData.totalPrice || roomData.total_price || roomData.subtotal || 0,
    },
    options
  );
}

/** Insert a batch of normalized booking-room allocations in the supplied transaction. */
async function bulkCreateBookingRooms(rooms, options = {}) {
  return await BookingRooms.bulkCreate(
    rooms.map((room) => ({
      booking_id: room.bookingId || room.booking_id,
      room_id: room.roomId || room.room_id,
      quantity: room.quantity || 1,
      nightly_price_snapshot: room.nightlyPriceSnapshot || room.nightly_price_snapshot,
      subtotal: room.subtotal || 0,
      total_price: room.totalPrice || room.total_price || room.subtotal || 0,
    })),
    options
  );
}

/**
 * Insert a booking record using the supplied field values. Forward query options such as the
 * caller’s transaction.
 */
async function create(bookingData, options = {}) {
  return await Bookings.create(bookingData, options);
}

/**
 * Persist the supplied changes to the matching booking records. Forward query options such as
 * the caller’s transaction.
 */
async function update(bookingId, updateData, options = {}) {
  return await Bookings.update(updateData, {
    where: { id: bookingId },
    ...options,
  });
}

module.exports = {
  updateByBookingCode,
  updateStatus,
  updateStatusByDates,
  createBookingRoom,
  bulkCreateBookingRooms,
  create,
  update,
};

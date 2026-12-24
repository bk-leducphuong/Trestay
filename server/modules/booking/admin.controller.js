const {
  listBookings,
  getBooking,
  getBookingStats,
  getBookingTrend,
  getReservationCalendar,
  getReservationBoard,
} = require('./services/admin-bookings.service');

const { updateBookingStatus } = require('./services/updateBookingStatus');
const { forceCancelBooking } = require('./services/forceCancelBooking');
const { createManualBooking } = require('./services/createManualBooking');

/** List bookings for the property console and send the HTTP 200 response. */
const listBookingsHandler = async (req, res) => {
  const result = await listBookings({
    ...req.query,
    hotelId: req.hotelContext?.hotelId || req.query.hotelId,
  });

  res.status(200).json({
    data: result.bookings,
    meta: { page: result.page, limit: result.limit, total: result.total },
  });
};

/** Load booking for the property console and send the HTTP 200 response. */
const getBookingHandler = async (req, res) => {
  const booking = await getBooking(req.params.bookingId);

  res.status(200).json({ data: booking });
};

/** Load booking stats for the property console and send the HTTP 200 response. */
const getBookingStatsHandler = async (req, res) => {
  const stats = await getBookingStats(req.params.hotelId);

  res.status(200).json({ data: stats });
};

/** Load booking trend for the property console and send the HTTP 200 response. */
const getBookingTrendHandler = async (req, res) => {
  const trend = await getBookingTrend(req.params.hotelId, { days: req.query.days });

  res.status(200).json({ data: trend });
};

/** Update booking status for the property console and send the HTTP 200 response. */
const updateBookingStatusHandler = async (req, res) => {
  const result = await updateBookingStatus(req.params.bookingId, {
    status: req.body.status,
    actorUserId: req.user.id,
    requestId: req.id,
  });

  res.status(200).json({ data: result });
};

/** Cancel booking for the property console and send the HTTP 200 response. */
const cancelBookingHandler = async (req, res) => {
  const result = await forceCancelBooking(req.params.bookingId, {
    reason: req.body.reason,
    processRefund: req.body.processRefund,
    refundAmount: req.body.refundAmount,
    actorUserId: req.user.id,
    requestId: req.id,
  });

  res.status(200).json({ data: result });
};

/** Create booking for the property console and send the HTTP 201 response. */
const createBookingHandler = async (req, res) => {
  const hotelId = req.hotelContext?.hotelId || req.body.hotelId;
  const result = await createManualBooking(hotelId, req.body, {
    actorUserId: req.user.id,
    requestId: req.id,
  });

  res.status(201).json({ data: result });
};

/** Load reservation calendar for the property console and send the HTTP 200 response. */
const getReservationCalendarHandler = async (req, res) => {
  const data = await getReservationCalendar(req.params.hotelId, req.query);
  res.status(200).json({ data });
};

/** Load reservation board for the property console and send the HTTP 200 response. */
const getReservationBoardHandler = async (req, res) => {
  const data = await getReservationBoard(req.params.hotelId, req.query);
  res.status(200).json({ data });
};

module.exports = {
  listBookingsHandler,
  getBookingHandler,
  getBookingStatsHandler,
  getBookingTrendHandler,
  updateBookingStatusHandler,
  cancelBookingHandler,
  createBookingHandler,
  getReservationCalendarHandler,
  getReservationBoardHandler,
};

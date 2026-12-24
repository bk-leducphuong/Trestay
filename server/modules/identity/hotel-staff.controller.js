const {
  listHotelStaff,
  addHotelStaff,
  updateHotelStaff,
  removeHotelStaff,
} = require('./services/hotel-staff.service');

/** Extract the acting user and request IDs so write operations can record who made the change. */
const actor = (req) => ({ actorUserId: req.user?.id, requestId: req.id });

/** List hotel staff for the API and send the HTTP 200 response. */
const listHotelStaffHandler = async (req, res) => {
  const data = await listHotelStaff(req.params.hotelId);
  res.status(200).json({ data });
};

/** Handle add hotel staff handler for the API and send the HTTP 201 response. */
const addHotelStaffHandler = async (req, res) => {
  const data = await addHotelStaff(req.params.hotelId, req.body, actor(req));
  res.status(201).json({ data });
};

/** Update hotel staff for the API and send the HTTP 200 response. */
const updateHotelStaffHandler = async (req, res) => {
  const data = await updateHotelStaff(req.params.hotelId, req.params.userId, req.body, actor(req));
  res.status(200).json({ data });
};

/** Remove hotel staff for the API and send the HTTP 200 response. */
const removeHotelStaffHandler = async (req, res) => {
  const data = await removeHotelStaff(req.params.hotelId, req.params.userId, actor(req));
  res.status(200).json({ data });
};

module.exports = {
  listHotelStaffHandler,
  addHotelStaffHandler,
  updateHotelStaffHandler,
  removeHotelStaffHandler,
};

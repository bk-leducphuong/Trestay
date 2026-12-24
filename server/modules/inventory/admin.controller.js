const {
  listRoomInventory,
  getRoomInventory,
  getHotelOccupancy,
} = require('./services/admin-inventory.service');

const { updateRoomInventory } = require('./services/updateRoomInventory');

/** List rooms for the property console and send the HTTP 200 response. */
const listRoomsHandler = async (req, res) => {
  const data = await listRoomInventory(req.params.hotelId, {
    startDate: req.query.startDate,
    endDate: req.query.endDate,
  });

  res.status(200).json({ data });
};

/** Load room inventory for the property console and send the HTTP 200 response. */
const getRoomInventoryHandler = async (req, res) => {
  const data = await getRoomInventory(req.params.roomId, {
    startDate: req.query.startDate,
    endDate: req.query.endDate,
  });

  res.status(200).json({ data });
};

/** Update room inventory for the property console and send the HTTP 200 response. */
const updateRoomInventoryHandler = async (req, res) => {
  const data = await updateRoomInventory(req.params.roomId, req.body, {
    actorUserId: req.user.id,
    requestId: req.id,
  });

  res.status(200).json({ data });
};

/** Load hotel occupancy for the property console and send the HTTP 200 response. */
const getHotelOccupancyHandler = async (req, res) => {
  const data = await getHotelOccupancy(req.params.hotelId, {
    startDate: req.query.startDate,
    endDate: req.query.endDate,
  });

  res.status(200).json({ data });
};

module.exports = {
  listRoomsHandler,
  getRoomInventoryHandler,
  updateRoomInventoryHandler,
  getHotelOccupancyHandler,
};

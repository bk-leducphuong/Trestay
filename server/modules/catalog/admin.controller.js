const { listHotels, getHotel, updateHotel } = require('./services/admin-hotels.service');
const { listCities, listCountries } = require('./services/admin-locations.service');
const { listRooms, createRoom, updateRoom, deleteRoom } = require('./services/admin-rooms.service');
const {
  listPolicies,
  createPolicy,
  updatePolicy,
  deletePolicy,
} = require('./services/admin-policies.service');
const {
  listAmenities,
  getHotelAmenities,
  setHotelAmenities,
  getRoomAmenities,
  setRoomAmenities,
} = require('./services/admin-amenities.service');
const {
  listCancellationRules,
  createCancellationRule,
  updateCancellationRule,
  deleteCancellationRule,
} = require('./services/admin-cancellation-rules.service');

/** Extract the acting user and request IDs so write operations can record who made the change. */
const actor = (req) => ({ actorUserId: req.user?.id, requestId: req.id });

/** List hotels for the property console and send the HTTP 200 response. */
const listHotelsHandler = async (req, res) => {
  // `hotelScopeIds` is set for non-staff callers (their hotels); platform staff
  // get `undefined` and therefore a global list.
  const { hotels, page, limit, total } = await listHotels({
    ...req.query,
    hotelIds: req.hotelScopeIds,
  });
  res.status(200).json({ data: hotels, meta: { page, limit, total } });
};

/** List cities for the property console and send the HTTP 200 response. */
const listCitiesHandler = async (req, res) => {
  const { cities, page, limit, total } = await listCities(req.query);
  res.status(200).json({ data: cities, meta: { page, limit, total } });
};

/** List countries for the property console and send the HTTP 200 response. */
const listCountriesHandler = async (req, res) => {
  const { countries, page, limit, total } = await listCountries(req.query);
  res.status(200).json({ data: countries, meta: { page, limit, total } });
};

/** Load hotel for the property console and send the HTTP 200 response. */
const getHotelHandler = async (req, res) => {
  const data = await getHotel(req.params.hotelId);
  res.status(200).json({ data });
};

/** Update hotel for the property console and send the HTTP 200 response. */
const updateHotelHandler = async (req, res) => {
  const data = await updateHotel(req.params.hotelId, req.body, actor(req));
  res.status(200).json({ data });
};

/** List rooms for the property console and send the HTTP 200 response. */
const listRoomsHandler = async (req, res) => {
  const data = await listRooms(req.params.hotelId);
  res.status(200).json({ data });
};

/** Create room for the property console and send the HTTP 201 response. */
const createRoomHandler = async (req, res) => {
  const data = await createRoom(req.params.hotelId, req.body, actor(req));
  res.status(201).json({ data });
};

/** Update room for the property console and send the HTTP 200 response. */
const updateRoomHandler = async (req, res) => {
  const data = await updateRoom(req.params.hotelId, req.params.roomId, req.body, actor(req));
  res.status(200).json({ data });
};

/** Delete room for the property console and send the HTTP 200 response. */
const deleteRoomHandler = async (req, res) => {
  const data = await deleteRoom(req.params.hotelId, req.params.roomId, actor(req));
  res.status(200).json({ data });
};

/** List policies for the property console and send the HTTP 200 response. */
const listPoliciesHandler = async (req, res) => {
  const data = await listPolicies(req.params.hotelId);
  res.status(200).json({ data });
};

/** Create policy for the property console and send the HTTP 201 response. */
const createPolicyHandler = async (req, res) => {
  const data = await createPolicy(req.params.hotelId, req.body, actor(req));
  res.status(201).json({ data });
};

/** Update policy for the property console and send the HTTP 200 response. */
const updatePolicyHandler = async (req, res) => {
  const data = await updatePolicy(req.params.hotelId, req.params.policyId, req.body, actor(req));
  res.status(200).json({ data });
};

/** Delete policy for the property console and send the HTTP 200 response. */
const deletePolicyHandler = async (req, res) => {
  const data = await deletePolicy(req.params.hotelId, req.params.policyId, actor(req));
  res.status(200).json({ data });
};

/** List amenities for the property console and send the HTTP 200 response. */
const listAmenitiesHandler = async (req, res) => {
  const { amenities, page, limit, total } = await listAmenities(req.query);
  res.status(200).json({ data: amenities, meta: { page, limit, total } });
};

/** Load hotel amenities for the property console and send the HTTP 200 response. */
const getHotelAmenitiesHandler = async (req, res) => {
  const data = await getHotelAmenities(req.params.hotelId);
  res.status(200).json({ data });
};

/** Set hotel amenities for the property console and send the HTTP 200 response. */
const setHotelAmenitiesHandler = async (req, res) => {
  const data = await setHotelAmenities(req.params.hotelId, req.body, actor(req));
  res.status(200).json({ data });
};

/** Load room amenities for the property console and send the HTTP 200 response. */
const getRoomAmenitiesHandler = async (req, res) => {
  const data = await getRoomAmenities(req.params.hotelId, req.params.roomId);
  res.status(200).json({ data });
};

/** Set room amenities for the property console and send the HTTP 200 response. */
const setRoomAmenitiesHandler = async (req, res) => {
  const data = await setRoomAmenities(req.params.hotelId, req.params.roomId, req.body, actor(req));
  res.status(200).json({ data });
};

/** List cancellation rules for the property console and send the HTTP 200 response. */
const listCancellationRulesHandler = async (req, res) => {
  const data = await listCancellationRules(req.params.hotelId);
  res.status(200).json({ data });
};

/** Create cancellation rule for the property console and send the HTTP 201 response. */
const createCancellationRuleHandler = async (req, res) => {
  const data = await createCancellationRule(req.params.hotelId, req.body, actor(req));
  res.status(201).json({ data });
};

/** Update cancellation rule for the property console and send the HTTP 200 response. */
const updateCancellationRuleHandler = async (req, res) => {
  const data = await updateCancellationRule(
    req.params.hotelId,
    req.params.ruleId,
    req.body,
    actor(req)
  );
  res.status(200).json({ data });
};

/** Delete cancellation rule for the property console and send the HTTP 200 response. */
const deleteCancellationRuleHandler = async (req, res) => {
  const data = await deleteCancellationRule(req.params.hotelId, req.params.ruleId, actor(req));
  res.status(200).json({ data });
};

module.exports = {
  listHotelsHandler,
  listCitiesHandler,
  listCountriesHandler,
  getHotelHandler,
  updateHotelHandler,
  listRoomsHandler,
  createRoomHandler,
  updateRoomHandler,
  deleteRoomHandler,
  listPoliciesHandler,
  createPolicyHandler,
  updatePolicyHandler,
  deletePolicyHandler,
  listAmenitiesHandler,
  getHotelAmenitiesHandler,
  setHotelAmenitiesHandler,
  getRoomAmenitiesHandler,
  setRoomAmenitiesHandler,
  listCancellationRulesHandler,
  createCancellationRuleHandler,
  updateCancellationRuleHandler,
  deleteCancellationRuleHandler,
};

const mediaModule = require('@modules/media');
const roomRepository = require('./repositories/room-admin.repository');
const guestRoutes = require('./guest.routes');
const adminRoutes = require('./admin.routes');
const locationAdminRoutes = require('./location.routes');
const amenityAdminRoutes = require('./amenity.routes');
const hotelRepository = require('./repositories/hotel.repository');
const destinationRepository = require('./repositories/destination.repository');
const hotelSnapshot = require('./repositories/hotel_search_snapshot.repository');
const { getHotelDetails } = require('./services/getHotelDetails');
const { searchRooms } = require('./services/searchRooms');
const { getHotelPolicies } = require('./services/getHotelPolicies');
const { getNearbyPlaces } = require('./services/getNearbyPlaces');
const { getNearbyPlacesByCategory } = require('./services/getNearbyPlacesByCategory');
const { getHotelsByIds } = require('./services/getHotelsByIds');
const { getRecentlyViewedHotels } = require('./services/getRecentlyViewedHotels');
const { getTrendingHotels } = require('./services/getTrendingHotels');
const { recordRecentlyViewedHotel } = require('./services/recordRecentlyViewedHotel');

/**
 * Catalog module - public interface.
 *
 * Owns hotels and rooms: hotel details/search, nearby places, policies, hotel
 * cards, and room lookup. Other modules may only use what is exported here;
 * never Catalog's models or repositories directly.
 */

async function getRoomsForHotel(hotelId) {
  return await roomRepository.findByHotelId(hotelId);
}

/** Expose catalog room lookup by ID to other modules. */
async function getRoomById(roomId) {
  return await roomRepository.findById(roomId);
}

/** Load a room only when it belongs to the requested hotel. */
async function getRoomForHotel(roomId, hotelId) {
  return await roomRepository.findByIdAndHotelId(roomId, hotelId);
}

// Write API for partner onboarding (catalog owns hotels + rooms).
async function createHotel(hotelData, options = {}) {
  return await hotelRepository.createHotel(hotelData, options);
}

/** Persist a hotel update through the catalog module boundary, forwarding repository options. */
async function updateHotel(hotelId, hotelData, options = {}) {
  return await hotelRepository.updateHotelFromPayload(hotelId, hotelData, options);
}

/** Resolve a city name to its catalog ID, forwarding repository options. */
async function findCityIdByName(name, options = {}) {
  return await hotelRepository.findCityIdByName(name, options);
}

/** Create a room through the catalog module boundary, forwarding repository options. */
async function createRoom(roomData, options = {}) {
  return await roomRepository.create(roomData, options);
}

/** Persist room changes through the catalog module boundary, forwarding repository options. */
async function updateRoom(roomId, values, options = {}) {
  return await roomRepository.update(roomId, values, options);
}

/** Find a room by its name within the requested hotel. */
async function findRoomByHotelAndName(hotelId, roomName, options = {}) {
  return await roomRepository.findByHotelAndName(hotelId, roomName, options);
}

// Destination resolution (MySQL-only: cached active list + in-memory matching).
async function getActiveDestinationById(destinationId) {
  return await destinationRepository.findActiveById(destinationId);
}

/** Resolve free-form destination text to the repository’s best catalog match. */
async function findBestMatchDestinationByName(text) {
  return await destinationRepository.findBestMatchByName(text);
}

/** Return a bounded list of catalog destination suggestions matching the search text. */
async function suggestDestinations(text, limit) {
  return await destinationRepository.suggest(text, limit);
}

/**
 * Drop the in-process destination cache. Call after a destination is created,
 * edited or deactivated so the change is visible immediately.
 */
function invalidateDestinationsCache() {
  destinationRepository.invalidateCache();
}

// City images (used by search to enrich destination cards). Media owns the
// image tables/repository.
async function getCityImagesByCityIds(cityIds, options = {}) {
  return await mediaModule.getCityImagesByCityIds(cityIds, options);
}

// Active hotel counts for destination cards ("N hotels").
async function getActiveHotelCountsByDestination(filters = {}) {
  return await hotelRepository.countActiveHotelsByDestination(filters);
}

module.exports = {
  guestRoutes,
  adminRoutes,
  locationAdminRoutes,
  amenityAdminRoutes,

  // rooms
  getRoomsForHotel,
  getRoomById,
  getRoomForHotel,

  // onboarding writes
  createHotel,
  updateHotel,
  findCityIdByName,
  createRoom,
  updateRoom,
  findRoomByHotelAndName,

  // destinations
  getActiveDestinationById,
  findBestMatchDestinationByName,
  suggestDestinations,
  invalidateDestinationsCache,
  getCityImagesByCityIds,
  getActiveHotelCountsByDestination,

  // hotel search-snapshot projection (used by the snapshot worker + seeders)
  hotelSnapshot,

  // hotels
  getHotelDetails,
  searchRooms,
  getHotelPolicies,
  getNearbyPlaces,
  getNearbyPlacesByCategory,
  getHotelsByIds,
  getRecentlyViewedHotels,
  getTrendingHotels,
  recordRecentlyViewedHotel,
};

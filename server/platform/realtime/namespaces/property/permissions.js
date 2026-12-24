const { ROLES, HOTEL_ROLES } = require('@platform/auth/roles');

/**
 * Permission helpers for the /property namespace.
 */

function findHotelRole(hotelRoles, hotelId) {
  return hotelRoles.find((hotelRole) => hotelRole.hotelId === hotelId);
}

/** Allow access for a hotel member or a user with the global admin role. */
function hasHotelAccess(hotelRoles, userRoles, hotelId) {
  return Boolean(findHotelRole(hotelRoles, hotelId)) || userRoles.includes(ROLES.ADMIN);
}

/** Check whether the user has the hotel membership and role required to manage its staff. */
function isOwnerOrManager(hotelRoles, userRoles, hotelId) {
  const hotelRole = findHotelRole(hotelRoles, hotelId);

  return (
    Boolean(hotelRole) &&
    ([HOTEL_ROLES.OWNER, HOTEL_ROLES.MANAGER].includes(hotelRole.role) ||
      userRoles.includes(ROLES.ADMIN))
  );
}

/** Check whether the user has a global role allowed to manage room inventory. */
function canManageInventory(userRoles) {
  return [ROLES.OWNER, ROLES.MANAGER, ROLES.STAFF, ROLES.ADMIN].some((role) =>
    userRoles.includes(role)
  );
}

module.exports = { findHotelRole, hasHotelAccess, isOwnerOrManager, canManageInventory };

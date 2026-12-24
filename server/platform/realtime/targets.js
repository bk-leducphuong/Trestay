/**
 * Socket.IO namespace and room conventions.
 *
 * Business modules publish through `@platform/realtime/publisher` and should
 * use these helpers instead of hard-coding room strings. The naming must match
 * the rooms joined by the namespace handlers under `./namespaces`.
 */

const NAMESPACES = Object.freeze({
  PUBLIC: '/public',
  USER: '/user',
  PROPERTY: '/property',
  SUPPORT: '/support',
  ADMIN: '/admin',
});

/** Reject a missing identifier before constructing a realtime room name. */
function requireId(value, name) {
  if (value === undefined || value === null || value === '') {
    throw new Error(`${name} is required to build a realtime room`);
  }
  return value;
}

const rooms = Object.freeze({
  /** Build the private user room name from its required identifier. */
  user: (userId) => `user_${requireId(userId, 'userId')}`,
  /** Build the private property user room name from its required identifier. */
  propertyUser: (userId) => `property_user_${requireId(userId, 'userId')}`,
  /** Build the private admin room name from its required identifier. */
  admin: (userId) => `admin_${requireId(userId, 'userId')}`,
  /** Build the private hotel room name from its required identifier. */
  hotel: (hotelId) => `hotel_${requireId(hotelId, 'hotelId')}`,
  /** Build the private hotel page room name from its required identifier. */
  hotelPage: (hotelId) => `hotel_page_${requireId(hotelId, 'hotelId')}`,
  /** Build the private conversation room name from its required identifier. */
  conversation: (conversationId) => `conversation_${requireId(conversationId, 'conversationId')}`,
});

/** Add the leading slash expected by Socket.IO, defaulting an empty namespace to root. */
function normalizeNamespace(namespace) {
  if (!namespace) {
    return '/';
  }
  return namespace.startsWith('/') ? namespace : `/${namespace}`;
}

const KNOWN_NAMESPACES = new Set([...Object.values(NAMESPACES), '/']);

/** Check whether the normalized Socket.IO namespace is one of the supported namespaces. */
function isKnownNamespace(namespace) {
  return KNOWN_NAMESPACES.has(normalizeNamespace(namespace));
}

module.exports = { NAMESPACES, rooms, normalizeNamespace, isKnownNamespace };

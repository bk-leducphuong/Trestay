const { getAuthenticatedUserId } = require('@platform/auth/context');
const analyticsService = require('./services/analytics.service');
const { publishLocationEvent } = require('./services/location-event.service');
const { publishDirectionsClick } = require('./services/directions-event.service');

/** Load search demand for the API and send the HTTP 200 response. */
const getSearchDemand = async (req, res) => {
  const { nextDays, limit } = req.query;

  const demand = await analyticsService.getSearchDemand({
    nextDays: nextDays ? parseInt(nextDays, 10) : 90,
    limit: limit ? parseInt(limit, 10) : 50,
  });

  res.status(200).json({
    success: true,
    data: {
      demand,
    },
  });
};

/** Load my search summary for the API and send the HTTP 200 response. */
const getMySearchSummary = async (req, res) => {
  const userId = req.user.id;
  const summary = await analyticsService.getUserSearchSummary(userId);

  res.status(200).json({
    success: true,
    data: {
      summary,
    },
  });
};

/** Load my searches for the API and send the HTTP 200 response. */
const getMySearches = async (req, res) => {
  const userId = req.user.id;
  const { limit } = req.query;

  const searches = await analyticsService.getUserSearches(userId, {
    limit: limit ? parseInt(limit, 10) : 10,
  });

  res.status(200).json({
    success: true,
    data: {
      searches,
    },
  });
};

/** Handle track directions click for the API and send the HTTP 202 response. */
const trackDirectionsClick = async (req, res) => {
  const { hotelId, mode, source } = req.body;

  const result = await publishDirectionsClick({
    hotelId,
    mode,
    source,
    userId: getAuthenticatedUserId(req),
  });

  res.status(202).json({
    success: true,
    data: { eventId: result?.eventId ?? null },
  });
};

/** Handle track location event for the API and send the HTTP 202 response. */
const trackLocationEvent = async (req, res) => {
  const { event, source, errorCode } = req.body;

  const result = await publishLocationEvent({
    event,
    source,
    errorCode,
    userId: getAuthenticatedUserId(req),
  });

  res.status(202).json({
    success: true,
    data: { eventId: result?.eventId ?? null },
  });
};

module.exports = {
  getSearchDemand,
  getMySearchSummary,
  getMySearches,
  trackLocationEvent,
  trackDirectionsClick,
};

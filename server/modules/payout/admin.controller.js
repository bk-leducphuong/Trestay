const { isPlatformStaff } = require('@platform/auth/auth.middleware');
const {
  listPayouts,
  getPayout,
  getHotelPayoutSummary,
} = require('./services/admin-payouts.service');

const { generateEligiblePayouts } = require('./services/generateEligiblePayouts');
const { processPayout } = require('./services/processPayout');
const { setPayoutStatus } = require('./services/setPayoutStatus');
const { listConnectedAccounts } = require('./services/listConnectedAccounts');
const { checkConnectedAccount } = require('./services/checkConnectedAccount');
const { createConnectAccount } = require('./services/createConnectAccount');
const { createAccountLink } = require('./services/createAccountLink');
const { syncConnectedAccount } = require('./services/syncConnectedAccount');
const payoutSettings = require('./services/payout-settings');

/** Hotel context is authoritative for non-platform-staff; staff may go global. */
function callerScope(req) {
  return {
    actorUserId: req.user?.id,
    actorHotelId: req.hotelContext?.hotelId || null,
    isPlatformStaff: isPlatformStaff(req),
  };
}

/** List payouts for the property console and send the HTTP 200 response. */
const listPayoutsHandler = async (req, res) => {
  const scope = callerScope(req);
  const result = await listPayouts({
    ...req.query,
    hotelId: scope.actorHotelId || (scope.isPlatformStaff ? req.query.hotelId : undefined),
  });

  res.status(200).json({
    data: result.payouts,
    meta: { page: result.page, limit: result.limit, total: result.total },
  });
};

/** Load payout for the property console and send the HTTP 200 response. */
const getPayoutHandler = async (req, res) => {
  const payout = await getPayout(req.params.payoutId);

  res.status(200).json({ data: payout });
};

/** Load hotel payout summary for the property console and send the HTTP 200 response. */
const getHotelPayoutSummaryHandler = async (req, res) => {
  const summary = await getHotelPayoutSummary(req.params.hotelId);

  res.status(200).json({ data: summary });
};

/** Load payout settings for the property console and send the HTTP 200 response. */
const getPayoutSettingsHandler = async (req, res) => {
  res.status(200).json({
    data: {
      autoGenerate: payoutSettings.isAutoGenerateEnabled(),
      autoProcess: payoutSettings.isAutoProcessEnabled(),
      holdDays: payoutSettings.getHoldDays(),
      generationIntervalMs: payoutSettings.getGenerationIntervalMs(),
      processingIntervalMs: payoutSettings.getProcessingIntervalMs(),
      staleMinutes: payoutSettings.getStaleMinutes(),
      minimumAmount: payoutSettings.getMinimumPayoutAmount(),
    },
  });
};

/**
 * Handle generate eligible payouts handler for the property console and send the HTTP 201
 * response.
 */
const generateEligiblePayoutsHandler = async (req, res) => {
  const scope = callerScope(req);
  const result = await generateEligiblePayouts({
    cutoffDate: req.body.cutoffDate,
    ownerId: scope.isPlatformStaff ? req.body.ownerId : undefined,
    hotelId: scope.actorHotelId || (scope.isPlatformStaff ? req.body.hotelId : undefined),
    actorUserId: req.user.id,
    requestId: req.id,
  });

  res.status(201).json({ data: result });
};

/** Process payout for the property console and send the HTTP 200 response. */
const processPayoutHandler = async (req, res) => {
  const payout = await processPayout(req.params.payoutId, {
    actorUserId: req.user.id,
    requestId: req.id,
    // Only platform staff may force a retry ahead of the backoff window;
    // hotel owners must wait for the scheduled attempt (or the recovery job).
    force: isPlatformStaff(req),
  });

  res.status(200).json({ data: payout });
};

/** Set payout status for the property console and send the HTTP 200 response. */
const setPayoutStatusHandler = async (req, res) => {
  const payout = await setPayoutStatus(req.params.payoutId, {
    status: req.body.status,
    failureCode: req.body.failureCode,
    failureMessage: req.body.failureMessage,
    actorUserId: req.user.id,
    requestId: req.id,
  });

  res.status(200).json({ data: payout });
};

/** List connected accounts for the property console and send the HTTP 200 response. */
const listConnectedAccountsHandler = async (req, res) => {
  const scope = callerScope(req);
  const accounts = await listConnectedAccounts({
    hotelId: req.query.hotelId,
    ownerId: req.query.ownerId,
    ...scope,
  });

  res.status(200).json({ data: accounts });
};

/** Check connected account for the property console and send the HTTP 200 response. */
const checkConnectedAccountHandler = async (req, res) => {
  const scope = callerScope(req);
  const result = await checkConnectedAccount({
    hotelId: req.query.hotelId,
    ownerId: req.query.ownerId,
    ...scope,
  });

  res.status(200).json({ data: result });
};

/** Create connect account for the property console and send the HTTP 201 response. */
const createConnectAccountHandler = async (req, res) => {
  const scope = callerScope(req);
  const account = await createConnectAccount(req.body, {
    ...scope,
    requestId: req.id,
  });

  res.status(201).json({ data: account });
};

/** Create account link for the property console and send the HTTP 200 response. */
const createAccountLinkHandler = async (req, res) => {
  const link = await createAccountLink(
    {
      accountId: req.params.accountId,
      refreshUrl: req.body.refreshUrl,
      returnUrl: req.body.returnUrl,
    },
    { actorUserId: req.user.id, requestId: req.id }
  );

  res.status(200).json({ data: link });
};

/** Synchronize connected account for the property console and send the HTTP 200 response. */
const syncConnectedAccountHandler = async (req, res) => {
  const account = await syncConnectedAccount(req.params.accountId, {
    actorUserId: req.user.id,
    requestId: req.id,
  });

  res.status(200).json({ data: account });
};

module.exports = {
  listPayoutsHandler,
  getPayoutHandler,
  getHotelPayoutSummaryHandler,
  getPayoutSettingsHandler,
  generateEligiblePayoutsHandler,
  processPayoutHandler,
  setPayoutStatusHandler,
  listConnectedAccountsHandler,
  checkConnectedAccountHandler,
  createConnectAccountHandler,
  createAccountLinkHandler,
  syncConnectedAccountHandler,
};

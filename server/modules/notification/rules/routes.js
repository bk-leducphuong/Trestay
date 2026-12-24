/**
 * Trusted relative route builders for notification action links.
 *
 * Templates never interpolate an arbitrary URL from an event payload. Each
 * audience has a fixed route table; only the `provided` builder accepts an
 * externally supplied link, and that link must be a local absolute path.
 */

const GUEST_ROUTES = {
  /** Build the guest booking-details path using the booking code or ID. */
  bookingDetails: (vars) =>
    `/bookings/${encodeURIComponent(vars.bookingCode || vars.bookingId || '')}`,
  /** Build the guest booking path where payment can be retried. */
  paymentRetry: (vars) =>
    `/bookings/${encodeURIComponent(vars.bookingCode || vars.bookingId || '')}`,
  /** Return the guest reviews page path. */
  reviews: () => '/reviews',
  /** Build the messages path, selecting the conversation when its ID is available. */
  messages: (vars) =>
    vars.conversationId
      ? `/messages?conversationId=${encodeURIComponent(vars.conversationId)}`
      : '/messages',
  /** Return the guest account-settings page path. */
  accountSettings: () => '/account-settings',
  /** Validate and return a caller-provided relative action URL. */
  provided: (vars) => sanitizeRelativeUrl(vars.actionUrl),
};

const PROPERTY_ROUTES = {
  /** Build the property booking-details path using the booking ID. */
  booking: (vars) => `/bookings/${encodeURIComponent(vars.bookingId || '')}`,
  /** Build the property payout-details path using the payout ID. */
  payout: (vars) => `/payouts/${encodeURIComponent(vars.payoutId || '')}`,
  /** Return the property payout-list path. */
  payouts: () => '/payouts',
  /** Return the property connected-account settings path. */
  payoutSettings: () => '/payouts/connected-accounts',
  /** Build the property review-details path using the review ID. */
  review: (vars) => `/reviews/${encodeURIComponent(vars.reviewId || '')}`,
  /** Return the property refund-management path. */
  refunds: () => '/payments/refunds',
  /** Return the property settings path. */
  settings: () => '/settings',
  /** Validate and return a caller-provided relative action URL. */
  provided: (vars) => sanitizeRelativeUrl(vars.actionUrl),
};

/**
 * Allow only same-origin absolute paths. Reject protocol-relative ("//evil"),
 * absolute URLs and javascript: payloads.
 */
function sanitizeRelativeUrl(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//')) return null;
  if (trimmed.startsWith('/\\')) return null;
  if (/[\r\n]/.test(trimmed) || trimmed.includes('\u0000')) return null;
  return trimmed;
}

/**
 * Choose the guest or property route builder and return its relative action URL, or null for an
 * unknown route.
 */
function buildActionUrl({ audience, route, variables = {} }) {
  if (!route) return null;

  const table = audience === 'property' ? PROPERTY_ROUTES : GUEST_ROUTES;
  const builder = table[route];
  if (!builder) return null;

  return builder(variables);
}

module.exports = {
  GUEST_ROUTES,
  PROPERTY_ROUTES,
  buildActionUrl,
  sanitizeRelativeUrl,
};

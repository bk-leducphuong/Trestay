const ApiError = require('@shared/ApiError');

/**
 * Booking status state machine for admin operations.
 *
 * Terminal statuses cannot transition further. `cancelled`/`expired`/`no_show`
 * are terminal; `completed` is terminal.
 */

const BOOKING_STATUS = {
  PENDING: 'pending',
  PENDING_PAYMENT: 'pending_payment',
  CONFIRMED: 'confirmed',
  PAYMENT_FAILED: 'payment_failed',
  EXPIRED: 'expired',
  CHECKED_IN: 'checked_in',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  NO_SHOW: 'no_show',
};

const BOOKING_STATUS_VALUES = Object.values(BOOKING_STATUS);

const TERMINAL_STATUSES = [
  BOOKING_STATUS.COMPLETED,
  BOOKING_STATUS.CANCELLED,
  BOOKING_STATUS.EXPIRED,
  BOOKING_STATUS.NO_SHOW,
];

const ALLOWED_TRANSITIONS = {
  [BOOKING_STATUS.PENDING]: [BOOKING_STATUS.CONFIRMED, BOOKING_STATUS.CANCELLED],
  [BOOKING_STATUS.PENDING_PAYMENT]: [BOOKING_STATUS.CONFIRMED, BOOKING_STATUS.CANCELLED],
  [BOOKING_STATUS.PAYMENT_FAILED]: [BOOKING_STATUS.CONFIRMED, BOOKING_STATUS.CANCELLED],
  [BOOKING_STATUS.CONFIRMED]: [
    BOOKING_STATUS.CHECKED_IN,
    BOOKING_STATUS.NO_SHOW,
    BOOKING_STATUS.CANCELLED,
  ],
  [BOOKING_STATUS.CHECKED_IN]: [BOOKING_STATUS.COMPLETED, BOOKING_STATUS.CANCELLED],
  [BOOKING_STATUS.COMPLETED]: [],
  [BOOKING_STATUS.CANCELLED]: [],
  [BOOKING_STATUS.EXPIRED]: [],
  [BOOKING_STATUS.NO_SHOW]: [],
};

// Statuses from which cancelling must release held/reserved inventory.
const INVENTORY_HELD_STATUSES = [
  BOOKING_STATUS.PENDING,
  BOOKING_STATUS.PENDING_PAYMENT,
  BOOKING_STATUS.PAYMENT_FAILED,
  BOOKING_STATUS.CONFIRMED,
  BOOKING_STATUS.CHECKED_IN,
];

/** Check whether the value is one of this workflow’s supported statuses. */
function isValidStatus(status) {
  return BOOKING_STATUS_VALUES.includes(status);
}

/** Return whether the status is final and cannot progress through the normal workflow. */
function isTerminal(status) {
  return TERMINAL_STATUSES.includes(status);
}

/** Return whether the requested status change is allowed by the transition rules. */
function canTransition(from, to) {
  if (!isValidStatus(from) || !isValidStatus(to) || from === to) {
    return false;
  }
  return (ALLOWED_TRANSITIONS[from] || []).includes(to);
}

/** Reject a status change that is not allowed by the transition rules. */
function assertTransition(from, to) {
  if (!canTransition(from, to)) {
    throw new ApiError(
      409,
      'INVALID_BOOKING_STATUS_TRANSITION',
      `Cannot change booking status from '${from}' to '${to}'`
    );
  }
}

/**
 * Identify booking statuses that currently reserve rooms and need an inventory release on
 * cancellation.
 */
function requiresInventoryRelease(status) {
  return INVENTORY_HELD_STATUSES.includes(status);
}

module.exports = {
  BOOKING_STATUS,
  BOOKING_STATUS_VALUES,
  TERMINAL_STATUSES,
  INVENTORY_HELD_STATUSES,
  isValidStatus,
  isTerminal,
  canTransition,
  assertTransition,
  requiresInventoryRelease,
};

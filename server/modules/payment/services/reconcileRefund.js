const sequelize = require('@platform/database/connection');
const ApiError = require('@shared/ApiError');
const refunds = require('../repositories/refund.repository');
const transactions = require('../repositories/transaction-admin.repository');
const ledger = require('./ledger.service');
const ledgerAccounts = require('../repositories/ledger.repository');
const outbox = require('../repositories/outbox.repository');
const { presentRefund } = require('./refund-obligations');

/**
 * Reconcile a local refund obligation with the authoritative provider refund state.
 *
 * Called both when an API request or worker receives a provider result and when webhooks are
 * processed, so it must be idempotent and safe to retry: every local state change (refund row,
 * transaction status, ledger entries, and outbox event) commits in one database transaction.
 * If any step fails, the whole reconciliation rolls back and can be repaired by a later call.
 *
 * @param {string} refundId - Local refund obligation ID to reconcile.
 * @param {{ id: string, status: string, raw: object }} providerRefund - Provider refund snapshot.
 *   `raw` is the provider payload echo/refund object containing `charge`, `amount` in minor units,
 *   `currency`, and optional `failure_reason`.
 * @returns {Promise<object>} Public refund presentation plus the recalculated `transactionStatus`.
 * @throws {Error} When the refund obligation is missing or the provider status is unsupported.
 * @throws {ApiError} 409 `REFUND_PROVIDER_MISMATCH` when the provider result does not match the
 *   recorded payment, amount, or currency.
 */
async function reconcileRefund(refundId, providerRefund) {
  // Read outside the transaction only to resolve the parent transaction ID; the authoritative row
  // is re-read with a row lock inside the transaction below.
  const initial = await refunds.findById(refundId);
  if (!initial) throw new Error('Refund obligation not found');
  return sequelize.transaction(async (transaction) => {
    // Serialize reconciliation against concurrent refund creation/reconciliation for the same
    // payment and hotel balance.
    const options = { transaction, lock: transaction.LOCK.UPDATE };
    const payment = await transactions.findById(initial.transaction_id, options);
    // Match obligation creation: payment -> hotel payable -> refund rows.
    await ledgerAccounts.lockHotelBalance(payment.hotel_id, payment.currency, options);
    // Re-read the refund after acquiring the locks so we see the latest committed local state.
    const refund = await refunds.findById(refundId, options);
    const raw = providerRefund.raw;
    // Never apply a provider callback for a different charge, amount (provider amounts are in the
    // currency's minor unit), or currency to this obligation.
    if (
      !raw ||
      raw.charge !== payment.stripe_charge_id ||
      Number(raw.amount) !== Math.round(Number(refund.amount) * 100) ||
      String(raw.currency).toUpperCase() !== refund.currency.toUpperCase()
    ) {
      throw new ApiError(
        409,
        'REFUND_PROVIDER_MISMATCH',
        'Provider refund does not match the recorded obligation'
      );
    }
    // Confirmed provider failure is terminal for this provider refund ID, even after bank submission succeeded.
    // Locally failed/cancelled refunds stay failed; locally succeeded refunds stay succeeded unless the
    // provider confirms a failure for this refund ID. Otherwise trust the provider's current status.
    const providerFailed = ['failed', 'cancelled'].includes(providerRefund.status);
    const status = ['failed', 'cancelled'].includes(refund.status)
      ? refund.status
      : refund.status === 'succeeded' && !providerFailed
        ? 'succeeded'
        : providerRefund.status;
    // Reject unknown provider statuses instead of persisting an unmapped state.
    if (!['processing', 'pending', 'succeeded', 'failed', 'cancelled'].includes(status))
      throw new Error(`Unsupported provider refund status: ${status}`);
    const succeeded = status === 'succeeded';
    const terminal = ['succeeded', 'failed', 'cancelled'].includes(status);
    // Persist provider tracking details and workflow state. Terminal states release the worker
    // lease and retry schedule and clear any stale failure data on success; non-terminal states
    // clear the lease and schedule a retry one minute later.
    await refunds.update(
      refund.id,
      {
        providerRefundId: providerRefund.id,
        status,
        workflow_state: succeeded ? 'succeeded' : terminal ? 'needs_attention' : 'provider_pending',
        processedAt: terminal ? new Date() : null,
        lease_until: null,
        lease_token: null,
        next_retry_at: terminal ? null : new Date(Date.now() + 60000),
        failureCode: succeeded ? null : raw.failure_reason || refund.failure_code || null,
        failureMessage: succeeded ? null : raw.failure_reason || refund.failure_message || null,
      },
      { transaction }
    );
    // Recompute the payment status from the sum of all succeeded refunds (0.001 tolerance absorbs
    // floating-point rounding when comparing decimal currency amounts).
    const total = await refunds.sumSucceededForTransaction(payment.id, { transaction });
    const transactionStatus =
      total >= Number(payment.amount) - 0.001
        ? 'refunded'
        : total > 0
          ? 'partially_refunded'
          : 'completed';
    await transactions.updateStatus(payment.id, transactionStatus, { transaction });
    if (succeeded) {
      // Also repairs legacy rows marked succeeded before their ledger committed.
      // The ledger posting is idempotent by refund entry group key.
      await ledger.recordRefundSucceeded(
        {
          refund: {
            ...(refund.toJSON ? refund.toJSON() : refund),
            provider_refund_id: providerRefund.id,
          },
          transaction: payment,
        },
        { transaction }
      );
    }
    if (['failed', 'cancelled'].includes(status)) {
      // If a succeeded ledger posting already exists for this refund, reverse it with a
      // compensating posting; a no-op otherwise.
      await ledger.recordRefundFailed(
        {
          refund: { ...refund.toJSON(), provider_refund_id: providerRefund.id },
          transaction: payment,
        },
        { transaction }
      );
    }
    // Outbox payload for downstream consumers (notifications, booking updates, analytics).
    const payload = {
      refundId: refund.id,
      transactionId: payment.id,
      bookingId: payment.booking_id,
      hotelId: payment.hotel_id,
      buyerId: payment.buyer_id,
      amount: Number(refund.amount),
      currency: refund.currency,
      status,
      transactionStatus,
    };
    // Publish a domain event only once the refund reaches a terminal state. The deterministic
    // dedupe key makes repeated reconciliations emit the event only once per refund and outcome.
    if (terminal)
      await outbox.record(
        `refund-${refund.id}-${status}`,
        succeeded ? 'payment.refund_succeeded' : 'payment.refund_failed',
        payload,
        { transaction }
      );
    // Return the updated public refund shape together with the recalculated transaction status.
    return {
      ...presentRefund({
        ...refund.toJSON(),
        status,
        provider_refund_id: providerRefund.id,
        workflow_state: succeeded ? 'succeeded' : terminal ? 'needs_attention' : 'provider_pending',
      }),
      transactionStatus,
    };
  });
}

module.exports = { reconcileRefund };

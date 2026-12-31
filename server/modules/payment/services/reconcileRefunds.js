const logger = require('@platform/logging');
const refunds = require('../repositories/refund.repository');
const transactions = require('../repositories/transaction-admin.repository');
const StripePaymentAdapter = require('../adapters/stripe-payment.adapter');
const { reconcileRefund } = require('./reconcileRefund');

/**
 * Daily provider-to-ledger sweep that compares local refund obligations with Stripe and repairs
 * any drift using `reconcileRefund`.
 *
 * Scope: all refunds that were submitted or have a provider refund ID (including rows already
 * marked `succeeded` or `needs_attention`), so missed webhooks, partial ledger postings, and
 * terminal-state transitions are corrected. It only reads provider state and never creates or
 * submits a new provider refund.
 *
 * Each refund is processed independently: a missing provider record or an error is logged and
 * counted as drift without aborting the rest of the sweep. Pagination is keyset-based by ID, so
 * newly inserted refunds are picked up on later pages without OFFSET cost.
 *
 * @returns {Promise<{checked: number, drift: number}>} `checked` is the number of refunds
 *   successfully reconciled; `drift` is the number of refunds whose provider state differed,
 *   could not be located, or failed to reconcile.
 */
async function reconcileRefunds() {
  const adapter = new StripePaymentAdapter();
  // Keyset pagination cursor: last seen refund ID from the previous page.
  let afterId;
  let checked = 0;
  let drift = 0;
  for (;;) {
    const page = await refunds.reconciliationPage(afterId);
    if (!page.length) break;
    for (const refund of page) {
      try {
        const payment = await transactions.findById(refund.transaction_id);
        // Prefer the stored provider refund ID; otherwise look it up on the charge by the local
        // refund record metadata (handles crashes before the ID was persisted).
        const provider = refund.provider_refund_id
          ? await adapter.getRefund(refund.provider_refund_id)
          : await adapter.findRefundForRecord(payment.stripe_charge_id, refund.id);
        if (!provider) {
          // Neither lookup could find the provider operation: flag for manual review instead of
          // issuing a new refund, which could double-refund the guest.
          drift++;
          logger.error(
            { refundId: refund.id },
            'Refund reconciliation could not locate provider operation; manual review required'
          );
          continue;
        }
        // Record that local and provider statuses differed before repairing the local row.
        if (provider.status !== refund.status) drift++;
        // Idempotently apply the provider snapshot to refund, transaction, ledger, and outbox.
        await reconcileRefund(refund.id, provider);
        checked++;
      } catch (error) {
        // Isolate failures per refund so one bad record does not stop the sweep.
        drift++;
        logger.error({ refundId: refund.id, error: error.message }, 'Refund reconciliation failed');
      }
    }
    afterId = page[page.length - 1].id;
  }
  logger.info({ checked, drift }, 'Refund daily reconciliation completed');
  return { checked, drift };
}

module.exports = { reconcileRefunds };

const { Op, fn, col } = require('sequelize');

const {
  refunds: Refunds,
  transactions: Transactions,
  bookings: Bookings,
  hotels: Hotels,
  users: Users,
} = require('@platform/database');

const { ACTIVE_REFUND_STATUSES } = require('../rules/refund-rules');

/**
 * Payment module refund repository.
 * Owns reads/writes of the `refunds` table for the admin surface.
 */

const DETAIL_INCLUDE = [
  {
    model: Transactions,
    as: 'transaction',
    attributes: [
      'id',
      'booking_id',
      'buyer_id',
      'hotel_id',
      'amount',
      'currency',
      'status',
      'transaction_type',
      'stripe_charge_id',
      'stripe_payment_intent_id',
    ],
    required: false,
  },
  {
    model: Bookings,
    as: 'booking',
    attributes: ['id', 'booking_code', 'status'],
    required: false,
  },
  { model: Hotels, as: 'hotel', attributes: ['id', 'name'], required: false },
  {
    model: Users,
    as: 'buyer',
    attributes: ['id', 'first_name', 'last_name', 'email'],
    required: false,
  },
];

const UPDATABLE_FIELDS = {
  providerRefundId: 'provider_refund_id',
  provider_refund_id: 'provider_refund_id',
  status: 'status',
  processedAt: 'processed_at',
  processed_at: 'processed_at',
  failureCode: 'failure_code',
  failure_code: 'failure_code',
  failureMessage: 'failure_message',
  failure_message: 'failure_message',
  metadata: 'metadata',
  ...Object.fromEntries(
    [
      'workflow_state',
      'attempt_count',
      'first_attempt_at',
      'next_retry_at',
      'lease_until',
      'lease_token',
    ].map((key) => [key, key])
  ),
};

class RefundRepository {
  /**
   * Insert a refund record using the supplied field values. Forward query options such as the
   * caller’s transaction.
   */
  async create(data, options = {}) {
    return await Refunds.create(
      {
        idempotency_key: data.idempotencyKey || null,
        workflow_state: data.workflowState || null,
        next_retry_at: data.idempotencyKey ? new Date() : null,
        booking_id: data.bookingId,
        transaction_id: data.transactionId,
        buyer_id: data.buyerId,
        hotel_id: data.hotelId,
        provider: data.provider || 'stripe',
        provider_refund_id: data.providerRefundId || null,
        amount: data.amount,
        currency: data.currency || 'USD',
        status: data.status || 'pending',
        reason: data.reason || 'customer_request',
        eligibility: data.eligibility || 'manual_review',
        processed_at: data.processedAt || null,
        failure_code: data.failureCode || null,
        failure_message: data.failureMessage || null,
        metadata: data.metadata || null,
      },
      options
    );
  }

  /**
   * Load the next ID-ordered page of refunds with a provider attempt or provider reference for
   * reconciliation.
   */
  async reconciliationPage(afterId, limit = 100) {
    return Refunds.findAll({
      where: {
        idempotency_key: { [Op.ne]: null },
        ...(afterId ? { id: { [Op.gt]: afterId } } : {}),
        [Op.or]: [
          { first_attempt_at: { [Op.ne]: null } },
          { provider_refund_id: { [Op.ne]: null } },
        ],
      },
      order: [['id', 'ASC']],
      limit,
    });
  }

  /** Find an unresolved manual-review refund record associated with the transaction. */
  async findReviewForTransaction(transactionId, options = {}) {
    return Refunds.findOne({
      where: { transaction_id: transactionId, workflow_state: 'manual_review', status: 'pending' },
      ...options,
    });
  }

  /**
   * Load matching refund records by key. Forward query options such as the caller’s
   * transaction.
   */
  async findByKey(key, options = {}) {
    return Refunds.findOne({ where: { idempotency_key: key }, ...options });
  }

  /**
   * Load eligible pending or processing refunds whose retry time and lease permit another
   * attempt.
   */
  async due(limit = 50) {
    return Refunds.findAll({
      where: {
        idempotency_key: { [Op.ne]: null },
        status: { [Op.in]: ['pending', 'processing'] },
        workflow_state: { [Op.notIn]: ['needs_attention', 'manual_review'] },
        [Op.and]: [
          { [Op.or]: [{ next_retry_at: null }, { next_retry_at: { [Op.lte]: new Date() } }] },
          { [Op.or]: [{ lease_until: null }, { lease_until: { [Op.lte]: new Date() } }] },
        ],
      },
      order: [['requested_at', 'ASC']],
      limit,
    });
  }

  /**
   * Find an active processing lease that prevents another refund attempt for the same
   * transaction.
   */
  async findLeasedForTransaction(transactionId, options = {}) {
    return Refunds.findOne({
      where: { transaction_id: transactionId, lease_until: { [Op.gt]: new Date() } },
      ...options,
    });
  }

  /**
   * Load the refund record by ID, returning null when no row matches. Forward query options
   * such as the caller’s transaction.
   */
  async findById(refundId, options = {}) {
    return await Refunds.findOne({ where: { id: refundId }, ...options });
  }

  /** Batch lookup used when enriching a page of bookings with refund state. */
  async findByIds(refundIds = [], options = {}) {
    if (!refundIds.length) return [];
    return await Refunds.findAll({
      where: { id: { [Op.in]: refundIds } },
      ...options,
    });
  }

  /**
   * Load the refund record by ID with the related records needed for its detail view. Forward
   * query options such as the caller’s transaction.
   */
  async findByIdWithRelations(refundId, options = {}) {
    return await Refunds.findOne({
      where: { id: refundId },
      include: DETAIL_INCLUDE,
      ...options,
    });
  }

  /**
   * Load matching refund records by provider refund ID. Forward query options such as the
   * caller’s transaction.
   */
  async findByProviderRefundId(providerRefundId, options = {}) {
    return await Refunds.findOne({
      where: { provider_refund_id: providerRefundId },
      ...options,
    });
  }

  /** List the hotel’s refunds using the requested status filters and pagination. */
  async findForHotel({
    hotelId,
    status,
    transactionId,
    dateFrom,
    dateTo,
    page = 1,
    limit = 20,
  } = {}) {
    const where = {};

    if (hotelId) where.hotel_id = hotelId;
    if (status) where.status = status;
    if (transactionId) where.transaction_id = transactionId;
    if (dateFrom || dateTo) {
      where.requested_at = {};
      if (dateFrom) where.requested_at[Op.gte] = dateFrom;
      if (dateTo) where.requested_at[Op.lte] = dateTo;
    }

    const safeLimit = Math.min(Math.max(parseInt(limit, 10) || 20, 1), 100);
    const safePage = Math.max(parseInt(page, 10) || 1, 1);

    return await Refunds.findAndCountAll({
      where,
      include: DETAIL_INCLUDE,
      order: [['requested_at', 'DESC']],
      limit: safeLimit,
      offset: (safePage - 1) * safeLimit,
      distinct: true,
    });
  }

  /**
   * Persist the supplied changes to the matching refund records. Forward query options such as
   * the caller’s transaction.
   */
  async update(refundId, updateData, options = {}) {
    const mapped = {};

    for (const [key, column] of Object.entries(UPDATABLE_FIELDS)) {
      if (updateData[key] !== undefined) {
        mapped[column] = updateData[key];
      }
    }

    if (Object.keys(mapped).length === 0) {
      return [0];
    }

    return await Refunds.update(mapped, { where: { id: refundId }, ...options });
  }

  /** Sum refund amounts already committed against the transaction’s refundable balance. */
  async sumActiveForTransaction(transactionId, options = {}) {
    const result = await Refunds.findOne({
      attributes: [[fn('SUM', col('amount')), 'total']],
      where: { transaction_id: transactionId, status: { [Op.in]: ACTIVE_REFUND_STATUSES } },
      raw: true,
      ...options,
    });

    return result?.total ? parseFloat(result.total) : 0;
  }

  /** Sum successfully refunded amounts for the transaction. */
  async sumSucceededForTransaction(transactionId, options = {}) {
    const result = await Refunds.findOne({
      attributes: [[fn('SUM', col('amount')), 'total']],
      where: { transaction_id: transactionId, status: 'succeeded' },
      raw: true,
      ...options,
    });

    return result?.total ? parseFloat(result.total) : 0;
  }

  /** Load the transaction’s refund records that still count as active commitments. */
  async findActiveForTransaction(transactionId, options = {}) {
    return await Refunds.findOne({
      where: {
        transaction_id: transactionId,
        status: { [Op.in]: ['pending', 'processing'] },
      },
      ...options,
    });
  }

  /** Sum successful refund amounts for the hotel under the supplied query options. */
  async sumSucceededForHotel(hotelId, options = {}) {
    const result = await Refunds.findOne({
      attributes: [[fn('SUM', col('amount')), 'total']],
      where: { hotel_id: hotelId, status: 'succeeded' },
      raw: true,
      ...options,
    });

    return result?.total ? parseFloat(result.total) : 0;
  }
}

module.exports = new RefundRepository();

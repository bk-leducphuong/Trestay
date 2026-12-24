const { IdempotencyKeys } = require('@platform/database');

class IdempotencyRepository {
  /**
   * Load matching idempotency records by user and key. Forward query options such as the
   * caller’s transaction.
   */
  async findByUserAndKey(userId, idempotencyKey, options = {}) {
    return await IdempotencyKeys.findOne({
      where: {
        user_id: userId,
        idempotency_key: idempotencyKey,
      },
      ...options,
    });
  }

  /**
   * Insert an idempotency record using the supplied field values. Forward query options such as
   * the caller’s transaction.
   */
  async create(data, options = {}) {
    return await IdempotencyKeys.create(
      {
        user_id: data.userId,
        idempotency_key: data.idempotencyKey,
        request_hash: data.requestHash,
        resource_type: data.resourceType,
        resource_id: data.resourceId,
        response_body: data.responseBody,
        status: data.status || 'processing',
        expires_at: data.expiresAt,
      },
      options
    );
  }

  /** Persist the completed request status and saved response for idempotent replay. */
  async markCompleted(id, data, options = {}) {
    return await IdempotencyKeys.update(
      {
        resource_type: data.resourceType,
        resource_id: data.resourceId,
        response_body: data.responseBody,
        status: 'completed',
        updated_at: new Date(),
      },
      {
        where: { id },
        ...options,
      }
    );
  }

  /** Mark the saved idempotent request as failed. */
  async markFailed(id, options = {}) {
    return await IdempotencyKeys.update(
      { status: 'failed', updated_at: new Date() },
      {
        where: { id },
        ...options,
      }
    );
  }

  /**
   * Re-claim a stale/failed record as 'processing' and refresh its lease.
   * Used to recover from a request that crashed mid-flight.
   */
  async touchProcessing(id, data = {}, options = {}) {
    return await IdempotencyKeys.update(
      {
        status: 'processing',
        request_hash: data.requestHash,
        expires_at: data.expiresAt,
        updated_at: new Date(),
      },
      {
        where: { id },
        ...options,
      }
    );
  }
}

module.exports = new IdempotencyRepository();

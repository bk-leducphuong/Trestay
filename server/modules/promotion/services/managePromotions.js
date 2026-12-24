const ApiError = require('@shared/ApiError');
const sequelize = require('@platform/database/connection');
const { auditService } = require('@platform/audit');

const promotionRepository = require('../repositories/promotion.repository');
const { isModeEnabled } = require('../rules/flags');
const {
  normalizePromotionInput,
  assertCodeAvailable,
  assertRoomsBelongToHotel,
  presentPromotion,
} = require('./promotionInput');

/**
 * Load a promotion for the hotel and return its management response; reject a missing
 * promotion.
 */
async function getPromotion(hotelId, promotionId) {
  const promotion = await promotionRepository.findById(promotionId);
  if (!promotion || String(promotion.hotel_id) !== String(hotelId)) {
    throw new ApiError(404, 'PROMOTION_NOT_FOUND', 'Promotion not found');
  }
  return presentPromotion(promotion);
}

/** Load and format a page of promotions belonging to the hotel. */
async function listPromotions(hotelId, filters = {}) {
  const page = Math.max(parseInt(filters.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(filters.limit, 10) || 20, 1), 100);
  const { rows, count } = await promotionRepository.listByHotel(hotelId, filters, {
    limit,
    offset: (page - 1) * limit,
  });
  return { promotions: rows.map(presentPromotion), page, limit, total: count };
}

/** Validate the promotion and room scope, then persist the promotion and its room links. */
async function createPromotion(hotelId, payload, { actorUserId, requestId } = {}) {
  const { values, roomIds } = normalizePromotionInput(payload);
  await assertCodeAvailable(hotelId, values.normalized_code);
  await assertRoomsBelongToHotel(hotelId, roomIds);

  const promotion = await sequelize.transaction(async (transaction) => {
    const created = await promotionRepository.createPromotion(
      {
        ...values,
        hotel_id: hotelId,
        status: 'draft',
        reserved_count: 0,
        redeemed_count: 0,
        version: 1,
        created_by: actorUserId || null,
        updated_by: actorUserId || null,
      },
      { transaction }
    );
    await promotionRepository.setPromotionRooms(created.id, roomIds, { transaction });
    return created;
  });

  await auditService.record({
    actorUserId,
    actorType: actorUserId ? 'user' : 'system',
    action: 'promotion.created',
    entityType: 'promotion',
    entityId: promotion.id,
    hotelId,
    after: values,
    requestId,
  });

  return getPromotion(hotelId, promotion.id);
}

/** Validate and persist editable promotion fields and room links for the hotel. */
async function updatePromotion(
  hotelId,
  promotionId,
  payload,
  { actorUserId, requestId, expectedVersion } = {}
) {
  const existing = await promotionRepository.findById(promotionId);
  if (!existing || String(existing.hotel_id) !== String(hotelId)) {
    throw new ApiError(404, 'PROMOTION_NOT_FOUND', 'Promotion not found');
  }
  if (existing.status !== 'draft') {
    throw new ApiError(
      409,
      'PROMOTION_NOT_EDITABLE',
      'Only draft promotions can be edited; pause or archive and create a new promotion'
    );
  }

  const version = expectedVersion === undefined ? existing.version : Number(expectedVersion);
  if (Number(version) !== Number(existing.version)) {
    throw new ApiError(
      409,
      'PROMOTION_VERSION_CONFLICT',
      'This promotion was changed by someone else. Reload it and try again'
    );
  }

  const { values, roomIds } = normalizePromotionInput(payload, existing);
  await assertCodeAvailable(hotelId, values.normalized_code, { excludeId: promotionId });
  await assertRoomsBelongToHotel(hotelId, roomIds);

  await sequelize.transaction(async (transaction) => {
    const count = await promotionRepository.updateDraftWithVersion(
      promotionId,
      version,
      { ...values, updated_by: actorUserId || null },
      { transaction }
    );
    if (count !== 1) {
      throw new ApiError(
        409,
        'PROMOTION_VERSION_CONFLICT',
        'This promotion was changed by someone else. Reload it and try again'
      );
    }
    await promotionRepository.setPromotionRooms(promotionId, roomIds, { transaction });
  });

  await auditService.record({
    actorUserId,
    actorType: actorUserId ? 'user' : 'system',
    action: 'promotion.updated',
    entityType: 'promotion',
    entityId: promotionId,
    hotelId,
    before: existing,
    after: values,
    requestId,
  });

  return getPromotion(hotelId, promotionId);
}

/** Validate a promotion lifecycle change and persist the target status for the hotel. */
async function changeStatus(
  hotelId,
  promotionId,
  nextStatus,
  allowedFrom,
  { actorUserId, requestId } = {}
) {
  const existing = await promotionRepository.findById(promotionId);
  if (!existing || String(existing.hotel_id) !== String(hotelId)) {
    throw new ApiError(404, 'PROMOTION_NOT_FOUND', 'Promotion not found');
  }
  if (!allowedFrom.includes(existing.status)) {
    throw new ApiError(
      409,
      'PROMOTION_INVALID_TRANSITION',
      `Cannot move a ${existing.status} promotion to ${nextStatus}`
    );
  }

  if (nextStatus === 'active') {
    if (!isModeEnabled(existing.mode)) {
      throw new ApiError(
        409,
        'PROMOTION_MODE_DISABLED',
        'This promotion mode is currently disabled by the platform'
      );
    }
    if (existing.discount_type === 'percentage' && !(existing.discount_basis_points > 0)) {
      throw new ApiError(400, 'PROMOTION_INCOMPLETE', 'Percentage discount is missing');
    }
    if (existing.discount_type === 'fixed' && !(Number(existing.discount_value) > 0)) {
      throw new ApiError(400, 'PROMOTION_INCOMPLETE', 'Fixed discount is missing');
    }
    if (existing.mode === 'code' && !existing.normalized_code) {
      throw new ApiError(400, 'PROMOTION_INCOMPLETE', 'Promo code is missing');
    }
    if (
      existing.mode === 'automatic' &&
      existing.room_scope === 'selected' &&
      (existing.promotionRooms || []).length === 0
    ) {
      throw new ApiError(400, 'PROMOTION_INCOMPLETE', 'Selected-room promotion has no rooms');
    }
  }

  await promotionRepository.updatePromotion(promotionId, {
    status: nextStatus,
    updated_by: actorUserId || null,
  });

  await auditService.record({
    actorUserId,
    actorType: actorUserId ? 'user' : 'system',
    action: `promotion.${nextStatus}`,
    entityType: 'promotion',
    entityId: promotionId,
    hotelId,
    before: { status: existing.status },
    after: { status: nextStatus },
    requestId,
  });

  return getPromotion(hotelId, promotionId);
}

/** Move the promotion into the active lifecycle state. */
async function activatePromotion(hotelId, promotionId, actor = {}) {
  return changeStatus(hotelId, promotionId, 'active', ['draft', 'paused'], actor);
}

/** Pause the promotion so it stops being offered. */
async function pausePromotion(hotelId, promotionId, actor = {}) {
  return changeStatus(hotelId, promotionId, 'paused', ['active'], actor);
}

/** Archive the promotion through the promotion lifecycle rules. */
async function archivePromotion(hotelId, promotionId, actor = {}) {
  return changeStatus(hotelId, promotionId, 'archived', ['draft', 'active', 'paused'], actor);
}

/** Load the hotel promotion’s redemption history with pagination. */
async function listRedemptions(hotelId, promotionId, filters = {}) {
  const promotion = await promotionRepository.findById(promotionId);
  if (!promotion || String(promotion.hotel_id) !== String(hotelId)) {
    throw new ApiError(404, 'PROMOTION_NOT_FOUND', 'Promotion not found');
  }

  const page = Math.max(parseInt(filters.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(filters.limit, 10) || 20, 1), 100);
  const { rows, count } = await promotionRepository.listRedemptionsByPromotion(promotionId, {
    limit,
    offset: (page - 1) * limit,
  });

  return { redemptions: rows, page, limit, total: count };
}

module.exports = {
  getPromotion,
  listPromotions,
  createPromotion,
  updatePromotion,
  activatePromotion,
  pausePromotion,
  archivePromotion,
  listRedemptions,
};

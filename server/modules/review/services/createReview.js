const { uuidv7 } = require('uuidv7');

const ApiError = require('@shared/ApiError');
const logger = require('@platform/logging');
const { sequelize } = require('@platform/database');
const { publish, DOMAIN_EVENTS } = require('@platform/events');
const bookingModule = require('@modules/booking');
const mediaModule = require('@modules/media');

const reviewRepository = require('../repositories/review.repository');
const reviewMediaRepository = require('../repositories/review-media.repository');
const { MIN_RATING, MAX_RATING } = require('../rules/rating-summary');
const { MAX_REVIEW_MEDIA, MAX_REVIEW_MEDIA_BYTES } = require('../constants');

const CRITERIA_KEYS = ['cleanliness', 'location', 'service', 'value'];

/** Normalize and validate the submitted review rating. */
function normalizeRating(value, field) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < MIN_RATING || parsed > MAX_RATING) {
    throw new ApiError(400, 'INVALID_RATING', `${field} must be between 1 and 10`);
  }
  // Stored as DECIMAL(3,1)
  return Math.round(parsed * 10) / 10;
}

/** Validate the count and supported types of uploaded review media. */
function validateMediaFiles(files) {
  if (!Array.isArray(files) || files.length === 0) {
    return [];
  }
  if (files.length > MAX_REVIEW_MEDIA) {
    throw new ApiError(
      400,
      'TOO_MANY_REVIEW_MEDIA',
      `A review can include at most ${MAX_REVIEW_MEDIA} photos`
    );
  }

  for (const file of files) {
    if (!file?.buffer?.length) {
      throw new ApiError(400, 'INVALID_REVIEW_MEDIA', 'The uploaded photo is empty');
    }
    if (file.buffer.length > MAX_REVIEW_MEDIA_BYTES) {
      throw new ApiError(
        400,
        'REVIEW_MEDIA_TOO_LARGE',
        `Each photo must be ${Math.round(MAX_REVIEW_MEDIA_BYTES / (1024 * 1024))} MB or smaller`
      );
    }
  }

  return files;
}

/** Shape stored review-media metadata into the response returned to the guest. */
function toReviewMediaResponse(row) {
  const media = row?.toJSON ? row.toJSON() : row;
  return {
    id: media.id,
    media_type: media.media_type || 'image',
    url: media.url,
    thumbnail_url: media.thumbnail_url ?? media.url,
    display_order: media.display_order ?? 0,
  };
}

/** Remove newly uploaded media when review creation cannot complete. */
async function cleanupUploadedMedia(uploadedMedia) {
  await Promise.allSettled(
    uploadedMedia.flatMap((media) => [
      mediaModule.removeObject(media.url).catch(() => null),
      mediaModule.image.deleteImage(media.id).catch(() => null),
    ])
  );
}

/**
 * Create a review for a completed booking.
 *
 * Post-moderation policy: the review is published immediately. Optional guest
 * photos are uploaded through the media module and linked via `review_media`
 * in the same database transaction as the review row.
 */
async function createReview(
  userId,
  { hotelId, bookingCode, ratings, title, comment },
  options = {}
) {
  const files = validateMediaFiles(options.files);

  if (!hotelId || !bookingCode) {
    throw new ApiError(400, 'MISSING_REQUIRED_FIELDS', 'hotelId and bookingCode are required');
  }
  if (!ratings || typeof ratings !== 'object') {
    throw new ApiError(400, 'MISSING_REVIEW_RATINGS', 'ratings object is required');
  }
  if (!comment || !String(comment).trim()) {
    throw new ApiError(400, 'MISSING_REVIEW_COMMENT', 'comment is required');
  }

  const normalizedRatings = { overall: normalizeRating(ratings.overall, 'ratings.overall') };
  for (const key of CRITERIA_KEYS) {
    if (ratings[key] !== undefined && ratings[key] !== null) {
      normalizedRatings[key] = normalizeRating(ratings[key], `ratings.${key}`);
    }
  }

  // Eligibility is owned by the Booking module - we only use its public interface.
  const booking = await bookingModule.getCompletedBookingForReview({
    bookingCode,
    buyerId: userId,
    hotelId,
  });

  if (!booking) {
    throw new ApiError(
      409,
      'REVIEW_NOT_ELIGIBLE',
      'This booking is not eligible for review (it must be completed and belong to you)'
    );
  }

  const existingReview = await reviewRepository.findByBookingId(booking.id);
  if (existingReview) {
    throw new ApiError(409, 'REVIEW_ALREADY_EXISTS', 'This booking has already been reviewed');
  }

  let review;
  let mediaRows = [];

  if (files.length === 0) {
    review = await reviewRepository.create({
      userId,
      hotelId,
      bookingId: booking.id,
      ratings: normalizedRatings,
      title: title ? String(title).trim() : null,
      comment: String(comment).trim(),
      status: 'published',
      isVerified: true,
    });
  } else {
    const reviewId = uuidv7();
    const uploadedMedia = [];

    try {
      for (const file of files) {
        const uploaded = await mediaModule.image.uploadImage('review', reviewId, file, false);
        uploadedMedia.push(uploaded);
      }

      await sequelize.transaction(async (transaction) => {
        review = await reviewRepository.create(
          {
            id: reviewId,
            userId,
            hotelId,
            bookingId: booking.id,
            ratings: normalizedRatings,
            title: title ? String(title).trim() : null,
            comment: String(comment).trim(),
            status: 'published',
            isVerified: true,
          },
          { transaction }
        );

        mediaRows = await reviewMediaRepository.createManyForReview(
          review.id,
          uploadedMedia.map((media, index) => ({
            objectKey: media.url,
            displayOrder: index,
          })),
          { transaction }
        );
      });
    } catch (error) {
      await cleanupUploadedMedia(uploadedMedia);
      throw error;
    }
  }

  await publish(DOMAIN_EVENTS.REVIEW_CREATED, {
    reviewId: review.id,
    hotelId,
    userId,
  });

  const notificationModule = require('@modules/notification');
  try {
    await notificationModule.recordDomainEvent(`review-created-${review.id}`, 'review.created', {
      reviewId: review.id,
      hotelId,
      userId,
    });
  } catch (error) {
    // The review is already committed; a failed handoff must not turn a
    // successful creation into an error the client retries into a duplicate.
    logger.error(
      { reviewId: review.id, error: error.message },
      'Failed to record review notification fact'
    );
  }

  return {
    reviewId: review.id,
    status: review.status,
    media: mediaRows.map(toReviewMediaResponse),
  };
}

module.exports = { createReview };

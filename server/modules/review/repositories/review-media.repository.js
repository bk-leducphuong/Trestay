const { uuidv7 } = require('uuidv7');

const { review_media: ReviewMedia } = require('@platform/database');

/**
 * Repository for guest-uploaded review media. Public reads include these rows
 * through `review.query.js`; this repository owns writes.
 */
class ReviewMediaRepository {
  /** Insert the uploaded media metadata linked to one review. */
  async createManyForReview(reviewId, mediaItems = [], options = {}) {
    if (!Array.isArray(mediaItems) || mediaItems.length === 0) {
      return [];
    }

    const rows = mediaItems.map((item, index) => ({
      id: uuidv7(),
      review_id: reviewId,
      media_type: item.mediaType || 'image',
      url: item.objectKey,
      thumbnail_url: item.thumbnailUrl || item.objectKey,
      display_order: item.displayOrder ?? index,
      created_at: new Date(),
    }));

    return await ReviewMedia.bulkCreate(rows, {
      returning: true,
      ...options,
    });
  }
}

module.exports = new ReviewMediaRepository();

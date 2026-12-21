'use strict';

/**
 * Point seeded `review_media` rows at a current active image for the review's
 * hotel when their stored object key no longer exists in `images` (for example
 * after hotel images were re-uploaded with new keys).
 *
 * Idempotent: only rows without a matching active image are updated.
 */
module.exports = {
  up: async (queryInterface) => {
    await queryInterface.sequelize.query(`
      UPDATE review_media rm
      JOIN reviews r ON r.id = rm.review_id
      JOIN (
        SELECT entity_id, MIN(object_key) AS object_key
        FROM images
        WHERE entity_type = 'hotel' AND status = 'active'
        GROUP BY entity_id
      ) img ON img.entity_id = r.hotel_id
      LEFT JOIN images current_img
        ON current_img.object_key = rm.url
       AND current_img.status = 'active'
      SET rm.url = img.object_key,
          rm.thumbnail_url = img.object_key
      WHERE current_img.id IS NULL
    `);
  },

  // Reverting would restore URLs to objects that no longer exist.
  down: async () => {},
};

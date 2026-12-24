'use strict';

/**
 * Point seeded `review_media` rows at a current active image for the review's
 * hotel when their stored object key no longer exists in `images` (for example
 * after hotel images were re-uploaded with new keys).
 *
 * `images` has no index on `object_key` alone, so joining or using NOT EXISTS
 * against the full images table per review_media row is prohibitively slow on
 * large databases. Load the active keys once, filter the stale rows in memory,
 * and apply idempotent updates in small batches.
 */
const BATCH_SIZE = 500;

module.exports = {
  /** Repair stale review media urls. */
  up: async (queryInterface) => {
    const { sequelize } = queryInterface;
    const { QueryTypes } = sequelize;

    const activeImages = await sequelize.query(
      "SELECT object_key FROM images WHERE status = 'active'",
      { type: QueryTypes.SELECT }
    );
    const activeKeys = new Set(activeImages.map((row) => row.object_key));

    const rows = await sequelize.query(
      `SELECT rm.id,
              rm.url,
              replacement.object_key AS replacement
         FROM review_media rm
         JOIN reviews r ON r.id = rm.review_id
         JOIN (
           SELECT entity_id, MIN(object_key) AS object_key
             FROM images
            WHERE entity_type = 'hotel' AND status = 'active'
            GROUP BY entity_id
         ) replacement ON replacement.entity_id = r.hotel_id
        ORDER BY rm.id`,
      { type: QueryTypes.SELECT }
    );

    const staleRows = rows.filter((row) => row.replacement && !activeKeys.has(row.url));
    if (staleRows.length === 0) {
      return;
    }

    for (let offset = 0; offset < staleRows.length; offset += BATCH_SIZE) {
      const chunk = staleRows.slice(offset, offset + BATCH_SIZE);
      const replacements = {};
      const caseClauses = chunk
        .map((row, index) => {
          replacements[`id${index}`] = row.id;
          replacements[`key${index}`] = row.replacement;
          return `WHEN :id${index} THEN :key${index}`;
        })
        .join(' ');
      const idList = chunk.map((_, index) => `:id${index}`).join(', ');

      await sequelize.query(
        `UPDATE review_media
            SET url = CASE id ${caseClauses} ELSE url END,
                thumbnail_url = CASE id ${caseClauses} ELSE thumbnail_url END
          WHERE id IN (${idList})`,
        { replacements }
      );
    }
  },

  // Reverting would restore URLs to objects that no longer exist.
  down: async () => {},
};

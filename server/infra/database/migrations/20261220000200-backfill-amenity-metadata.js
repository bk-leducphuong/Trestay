'use strict';

const { AMENITY_METADATA } = require('../../../modules/catalog/amenity.metadata');

/**
 * Backfill icon and description for existing seed amenity rows while leaving
 * any admin-provided values intact.
 */
module.exports = {
  /** Backfill amenity metadata. */
  up: async (queryInterface) => {
    for (const [code, metadata] of Object.entries(AMENITY_METADATA)) {
      await queryInterface.sequelize.query(
        `UPDATE amenities
            SET icon = COALESCE(NULLIF(icon, ''), :icon),
                description = COALESCE(NULLIF(description, ''), :description),
                updated_at = NOW()
          WHERE code = :code
            AND (
              icon IS NULL OR icon = ''
              OR description IS NULL OR description = ''
            )`,
        {
          replacements: {
            code,
            icon: metadata.icon,
            description: metadata.description,
          },
        }
      );
    }
  },

  // Reverting would erase values admins may have edited after the backfill.
  down: async () => {},
};

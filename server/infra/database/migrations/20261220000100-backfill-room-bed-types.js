'use strict';

const { columnExists } = require('../migration-utils/schema');

/**
 * Backfill `rooms.bed_type` for rooms created before the column existed.
 *
 * Uses a sensible bed configuration per room type so every existing room has
 * guest-visible bed information. Admins can still edit individual rooms later.
 */
const BED_TYPE_BY_ROOM_TYPE = {
  single: 'single',
  double: 'double',
  twin: 'twin',
  suite: 'king',
  deluxe: 'queen',
  family: 'double',
  studio: 'double',
};

module.exports = {
  /** Backfill room bed types. */
  up: async (queryInterface) => {
    if (!(await columnExists(queryInterface, 'rooms', 'bed_type'))) {
      return;
    }

    const cases = Object.entries(BED_TYPE_BY_ROOM_TYPE)
      .map(([roomType, bedType]) => `WHEN '${roomType}' THEN '${bedType}'`)
      .join(' ');

    await queryInterface.sequelize.query(
      `UPDATE rooms
          SET bed_type = CASE room_type ${cases} ELSE 'double' END,
              updated_at = NOW()
        WHERE bed_type IS NULL`
    );
  },

  // Reverting would erase values admins may have edited after the backfill.
  down: async () => {},
};

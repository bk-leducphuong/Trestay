'use strict';

const { addIndexIfMissing } = require('../migration-utils/schema');

module.exports = {
  /** Add booking expiry index. */
  up: async (queryInterface) => {
    await addIndexIfMissing(queryInterface, 'bookings', ['status', 'expires_at'], {
      name: 'idx_bookings_status_expires_at',
    });
  },

  /** Undo the database changes introduced by the add booking expiry index migration. */
  down: async (queryInterface) => {
    await queryInterface.removeIndex('bookings', 'idx_bookings_status_expires_at');
  },
};

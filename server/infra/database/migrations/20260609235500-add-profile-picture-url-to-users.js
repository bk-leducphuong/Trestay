'use strict';

module.exports = {
  /** Add profile picture URL to users. */
  up: async (queryInterface, Sequelize) => {
    const table = await queryInterface.describeTable('users');
    if (!table.profile_picture_url) {
      await queryInterface.addColumn('users', 'profile_picture_url', {
        type: Sequelize.TEXT,
        allowNull: true,
        after: 'country',
      });
    }
  },

  /** Undo the database changes introduced by the add profile picture URL to users migration. */
  down: async (queryInterface) => {
    const table = await queryInterface.describeTable('users');
    if (table.profile_picture_url) {
      await queryInterface.removeColumn('users', 'profile_picture_url');
    }
  },
};

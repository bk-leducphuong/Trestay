'use strict';

module.exports = {
  /** Add payout related entity to notifications. */
  up: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('notifications', 'related_entity_type', {
      type: Sequelize.ENUM(
        'booking',
        'payment',
        'transaction',
        'review',
        'hotel',
        'room',
        'user',
        'refund',
        'payout'
      ),
      allowNull: true,
      comment: 'Type of related entity',
    });
  },

  /**
   * Undo the database changes introduced by the add payout related entity to notifications
   * migration.
   */
  down: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('notifications', 'related_entity_type', {
      type: Sequelize.ENUM(
        'booking',
        'payment',
        'transaction',
        'review',
        'hotel',
        'room',
        'user',
        'refund'
      ),
      allowNull: true,
      comment: 'Type of related entity',
    });
  },
};

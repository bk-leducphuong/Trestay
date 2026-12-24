'use strict';

module.exports = {
  /** Add booking expired notification type. */
  up: async (queryInterface) => {
    await queryInterface.sequelize.query(`
      ALTER TABLE notifications
      MODIFY notification_type ENUM(
        'booking_new',
        'booking_confirmed',
        'booking_cancelled',
        'booking_completed',
        'booking_status_update',
        'booking_expired',
        'payment_success',
        'payment_failed',
        'payment_refund',
        'payout_completed',
        'payout_failed',
        'review_new',
        'review_response',
        'message_new',
        'system_alert',
        'promotion',
        'account_update'
      ) NOT NULL
    `);
  },

  /**
   * Undo the database changes introduced by the add booking expired notification type
   * migration.
   */
  down: async (queryInterface) => {
    await queryInterface.sequelize.query(`
      ALTER TABLE notifications
      MODIFY notification_type ENUM(
        'booking_new',
        'booking_confirmed',
        'booking_cancelled',
        'booking_completed',
        'booking_status_update',
        'payment_success',
        'payment_failed',
        'payment_refund',
        'payout_completed',
        'payout_failed',
        'review_new',
        'review_response',
        'message_new',
        'system_alert',
        'promotion',
        'account_update'
      ) NOT NULL
    `);
  },
};

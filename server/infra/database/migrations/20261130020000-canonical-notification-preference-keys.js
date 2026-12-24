'use strict';

// Data normalization only: current template settings win on a key collision.
// Rendered deliveries and notification history do not need template aliases.
const RENAMES = [
  ['email.booking_confirmation', 'booking.confirmed.guest'],
  ['email.payment_failure', 'payment.failed.guest'],
];

/**
 * Copy preference values to their canonical keys and remove the superseded keys within a
 * transaction.
 */
async function renamePreferences(queryInterface, pairs) {
  await queryInterface.sequelize.transaction(async (transaction) => {
    for (const [source, target] of pairs) {
      await queryInterface.sequelize.query(
        `INSERT IGNORE INTO notification_preferences
          (id, user_id, scope, preference_key, channel, enabled, created_at, updated_at)
         SELECT UUID(), user_id, scope, :target, channel, enabled, created_at, updated_at
         FROM notification_preferences
         WHERE scope = 'type' AND preference_key = :source AND channel = 'email'`,
        { replacements: { source, target }, transaction }
      );
      await queryInterface.sequelize.query(
        `DELETE FROM notification_preferences
         WHERE scope = 'type' AND preference_key = :source AND channel = 'email'`,
        { replacements: { source }, transaction }
      );
    }
  });
}

module.exports = {
  /** Migrate notification preferences from legacy keys to their canonical template keys. */
  up: (queryInterface) => renamePreferences(queryInterface, RENAMES),
  /**
   * Undo the database changes introduced by the canonical notification preference keys
   * migration.
   */
  down: (queryInterface) =>
    renamePreferences(
      queryInterface,
      RENAMES.map(([source, target]) => [target, source])
    ),
};

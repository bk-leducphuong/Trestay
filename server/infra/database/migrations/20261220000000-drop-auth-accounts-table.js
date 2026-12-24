'use strict';

const { tableExists } = require('../migration-utils/schema');

/**
 * Drop the legacy local-auth credential table.
 *
 * Authentication is handled by Keycloak and local password flows have been
 * removed, so no application code reads or writes `auth_accounts` anymore.
 */
module.exports = {
  /** Drop auth accounts table. */
  up: async (queryInterface) => {
    if (await tableExists(queryInterface, 'auth_accounts')) {
      await queryInterface.dropTable('auth_accounts');
    }
  },

  /** Undo the database changes introduced by the drop auth accounts table migration. */
  down: async (queryInterface, Sequelize) => {
    if (await tableExists(queryInterface, 'auth_accounts')) {
      return;
    }

    await queryInterface.createTable('auth_accounts', {
      id: {
        type: Sequelize.UUID,
        allowNull: false,
        primaryKey: true,
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      provider: {
        type: Sequelize.ENUM('local', 'google', 'facebook', 'twitter', 'apple'),
        allowNull: false,
      },
      provider_user_id: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      password_hash: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });

    await queryInterface.addIndex('auth_accounts', ['user_id'], {
      name: 'idx_auth_accounts_user_id',
    });
    await queryInterface.addIndex('auth_accounts', ['provider', 'provider_user_id'], {
      name: 'idx_auth_accounts_provider_user_unique',
      unique: true,
    });
  },
};

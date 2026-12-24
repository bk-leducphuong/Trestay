'use strict';

const { tableExists } = require('../migration-utils/schema');

/**
 * Drop the legacy `invoices` table.
 *
 * No application code reads or writes invoices anymore; payment records live in
 * `transactions`, `payments`, `refunds`, and the ledger tables.
 */
module.exports = {
  /** Drop invoices table. */
  up: async (queryInterface) => {
    if (await tableExists(queryInterface, 'invoices')) {
      await queryInterface.dropTable('invoices');
    }
  },

  /** Undo the database changes introduced by the drop invoices table migration. */
  down: async (queryInterface, Sequelize) => {
    if (await tableExists(queryInterface, 'invoices')) {
      return;
    }

    await queryInterface.createTable('invoices', {
      id: {
        type: Sequelize.UUID,
        allowNull: false,
        primaryKey: true,
      },
      transaction_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'transactions', key: 'id' },
        onUpdate: 'CASCADE',
      },
      hotel_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'hotels', key: 'id' },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      invoice_number: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      amount: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      currency: {
        type: Sequelize.STRING(3),
        allowNull: false,
        defaultValue: 'USD',
      },
      tax_amount: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        defaultValue: 0.0,
      },
      subtotal: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM(
          'draft',
          'issued',
          'paid',
          'partially_paid',
          'overdue',
          'cancelled',
          'void'
        ),
        allowNull: false,
        defaultValue: 'draft',
      },
      due_date: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      issued_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      paid_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      invoice_url: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      metadata: {
        type: Sequelize.JSON,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    await queryInterface.addIndex('invoices', ['invoice_number'], {
      name: 'invoice_number_unique',
      unique: true,
    });
    await queryInterface.addIndex('invoices', ['transaction_id'], {
      name: 'transaction_id',
    });
    await queryInterface.addIndex('invoices', ['hotel_id'], {
      name: 'hotel_id',
    });
    await queryInterface.addIndex('invoices', ['status'], {
      name: 'status',
    });
  },
};

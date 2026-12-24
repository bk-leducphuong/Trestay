const { uuidv7 } = require('uuidv7');

/** Define the payment_outbox Sequelize model and return it to the database bootstrap. */
module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    'payment_outbox',
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        /** Generate a UUIDv7 when a new row is created. */
        defaultValue: () => uuidv7(),
        comment: 'Primary key (UUID v7).',
      },
      event_key: {
        type: DataTypes.STRING(255),
        allowNull: false,
        comment: 'Unique key used to deduplicate outbox events.',
      },
      event_type: {
        type: DataTypes.STRING(100),
        allowNull: false,
        comment: 'Domain event type being published.',
      },
      payload: {
        type: DataTypes.JSON,
        allowNull: false,
        comment: 'Serialized event payload.',
      },
      delivered_at: {
        type: DataTypes.DATE,
        allowNull: true,
        comment: 'Timestamp when the event was delivered; null while still pending.',
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        comment: 'Row creation timestamp.',
      },
    },
    {
      tableName: 'payment_outbox',
      timestamps: false,
      indexes: [
        {
          name: 'payment_outbox_event_key_unique',
          unique: true,
          using: 'BTREE',
          fields: [{ name: 'event_key' }],
        },
        {
          name: 'payment_outbox_delivery_due',
          using: 'BTREE',
          fields: [{ name: 'delivered_at' }, { name: 'created_at' }],
        },
      ],
    }
  );

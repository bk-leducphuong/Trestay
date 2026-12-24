const Sequelize = require('sequelize');
const { uuidv7 } = require('uuidv7');

/** Define the roles Sequelize model and return it to the database bootstrap. */
module.exports = function (sequelize, DataTypes) {
  const Role = sequelize.define(
    'roles',
    {
      id: {
        type: DataTypes.UUID,
        allowNull: false,
        primaryKey: true,
        /** Generate a UUIDv7 when a new row is created. */
        defaultValue: () => uuidv7(),
      },
      name: {
        type: DataTypes.ENUM(
          'guest',
          'user',
          'admin',
          'support_agent',
          'owner',
          'manager',
          'staff'
        ),
        allowNull: false,
        comment:
          'Role identifier. Includes global roles (guest, admin, etc.) and hotel-specific roles (owner, manager, staff).',
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Human readable description of the role.',
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at',
        defaultValue: Sequelize.Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'updated_at',
        defaultValue: Sequelize.Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    },
    {
      sequelize,
      tableName: 'roles',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'PRIMARY',
          unique: true,
          using: 'BTREE',
          fields: [{ name: 'id' }],
        },
        {
          name: 'unique_role_name',
          unique: true,
          using: 'BTREE',
          fields: [{ name: 'name' }],
        },
      ],
    }
  );

  /**
   * Connect role to user_roles, hotel_users, permissions, role_permissions through Sequelize
   * associations for related-record queries.
   */
  Role.associate = function (models) {
    Role.hasMany(models.user_roles, {
      foreignKey: 'role_id',
      as: 'user_roles',
    });

    Role.hasMany(models.hotel_users, {
      foreignKey: 'role_id',
      as: 'hotel_users',
    });

    Role.belongsToMany(models.permissions, {
      through: { model: models.role_permissions, unique: false },
      foreignKey: 'role_id',
      otherKey: 'permission_id',
      as: 'permissions',
    });
  };

  return Role;
};

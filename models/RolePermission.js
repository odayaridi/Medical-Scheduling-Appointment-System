const { Model, DataTypes } = require('sequelize');
const sequelize = require('../database/dbConfig');

class RolePermission extends Model {}

RolePermission.init(
  {
    roleId: {
      type: DataTypes.INTEGER,
      field: 'role_id',
      primaryKey: true,
    },
    permissionId: {
      type: DataTypes.INTEGER,
      field: 'permission_id',
      primaryKey: true,
    },
  },
  {
    sequelize,
    modelName: 'RolePermission',
    tableName: 'role_permissions',
    timestamps: false,
  }
);

module.exports = RolePermission;

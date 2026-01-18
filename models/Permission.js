const { Model, DataTypes } = require('sequelize');
const sequelize = require('../database/dbConfig');

class Permission extends Model {}

Permission.init(
  {
    permissionId: {
      type: DataTypes.INTEGER,
      field: 'permission_id',
      primaryKey: true,
      autoIncrement: true,
    },
    permissionName: {
      type: DataTypes.STRING(100),
      field: 'permission_name',
      allowNull: false,
      unique: true,
    },
  },
  {
    sequelize,
    modelName: 'Permission',
    tableName: 'permissions',
    timestamps: false,
  }
);

module.exports = Permission;

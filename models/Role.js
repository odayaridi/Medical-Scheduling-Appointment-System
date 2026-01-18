const { Model, DataTypes } = require('sequelize');
const sequelize = require('../database/dbConfig');

class Role extends Model {}

Role.init(
  {
    roleId: {
      type: DataTypes.INTEGER,
      field: 'role_id',
      primaryKey: true,
      autoIncrement: true,
    },
    roleName: {
      type: DataTypes.STRING(50),
      field: 'role_name',
      allowNull: false,
      unique: true,
    },
  },
  {
    sequelize,
    modelName: 'Role',
    tableName: 'roles',
    timestamps: false,
  }
);

module.exports = Role;

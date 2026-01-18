const { Model, DataTypes } = require('sequelize');
const sequelize = require('../database/dbConfig');

class User extends Model {}

User.init(
  {
    userId: {
      type: DataTypes.INTEGER,
      field: 'user_id',
      primaryKey: true,
      autoIncrement: true,
    },
    userFirstName: {
      type: DataTypes.STRING(100),
      field: 'user_first_name',
      allowNull: false,
    },
    userLastName: {
      type: DataTypes.STRING(100),
      field: 'user_last_name',
      allowNull: false,
    },
    userEmail: {
      type: DataTypes.STRING(100),
      field: 'user_email',
      allowNull: false,
      unique: true,
    },
    userPassword: {
      type: DataTypes.TEXT,
      field: 'user_password',
      allowNull: false,
    },
     userPhoneNumber: {
      type: DataTypes.STRING(20),
      field: 'user_phone_number',
      allowNull: false,
    },
    userRoleId: {
      type: DataTypes.INTEGER,
      field: 'role_id',
      allowNull: false,
    },
    isDeleted: {
      type: DataTypes.BOOLEAN,
      field: 'is_deleted',
      allowNull: false,
      defaultValue: false,
    },
    userCreatedAt: {
      type: DataTypes.DATE,
      field: 'created_at',
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    userUpdatedAt: {
      type: DataTypes.DATE,
      field: 'updated_at',
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: 'User',
    tableName: 'users',
    timestamps: false,
  }
);

module.exports = User;

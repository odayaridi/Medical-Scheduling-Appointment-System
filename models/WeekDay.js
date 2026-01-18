const { Model, DataTypes } = require('sequelize');
const sequelize = require('../database/dbConfig');

class Weekday extends Model {}

Weekday.init(
  {
    weekdayId: {
      type: DataTypes.INTEGER,
      field: 'weekday_id',
      primaryKey: true,
      autoIncrement: true,
    },
    weekdayName: {
      type: DataTypes.STRING(20),
      field: 'weekday_name',
      allowNull: false,
      unique: true,
    },
  },
  {
    sequelize,
    modelName: 'Weekday',
    tableName: 'weekdays',
    timestamps: false,
  }
);

module.exports = Weekday;

const { Model, DataTypes } = require('sequelize');
const sequelize = require('../database/dbConfig');

class DoctorSchedule extends Model {}

DoctorSchedule.init(
  {
    doctorId: {
      type: DataTypes.INTEGER,
      field: 'doctor_id',
      primaryKey: true,
      allowNull: false,
    },
    scheduleId: {
      type: DataTypes.INTEGER,
      field: 'schedule_id',
      primaryKey: true,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'DoctorSchedule',
    tableName: 'doctor_schedules',
    timestamps: false,
  }
);

module.exports = DoctorSchedule;

const { Model, DataTypes } = require('sequelize');
const sequelize = require('../database/dbConfig');

class Schedule extends Model {}

Schedule.init(
  {
    scheduleId: {
      type: DataTypes.INTEGER,
      field: 'schedule_id',
      primaryKey: true,
      autoIncrement: true,
    },
    // doctorId: {
    //   type: DataTypes.INTEGER,
    //   field: 'doctor_id',
    //   allowNull: false,
    // },
    weekdayId: {
      type: DataTypes.INTEGER,
      field: 'weekday_id',
      allowNull: false,
    },
    startTime: {
      type: DataTypes.TIME,
      field: 'start_time',
      allowNull: false,
    },
    endTime: {
      type: DataTypes.TIME,
      field: 'end_time',
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'Schedule',
    tableName: 'schedules',
    timestamps: false,
  }
);

module.exports = Schedule;

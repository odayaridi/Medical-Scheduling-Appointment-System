const { Model, DataTypes } = require('sequelize');
const sequelize = require('../database/dbConfig');

class AppointmentStatus extends Model {}

AppointmentStatus.init(
  {
    appointmentStatusId: {
      type: DataTypes.INTEGER,
      field: 'appointment_status_id',
      primaryKey: true,
      autoIncrement: true,
    },
    appointmentStatusName: {
      type: DataTypes.STRING(20),
      field: 'appointment_status_name',
      allowNull: false,
      unique: true,
    },
  },
  {
    sequelize,
    modelName: 'AppointmentStatus',
    tableName: 'appointment_statuses',
    timestamps: false,
  }
);

module.exports = AppointmentStatus;

const { Model, DataTypes } = require('sequelize');
const sequelize = require('../database/dbConfig');

class Appointment extends Model {}

Appointment.init(
  {
    appointmentId: {
      type: DataTypes.INTEGER,
      field: 'appointment_id',
      primaryKey: true,
      autoIncrement: true,
    },
    doctorId: {
      type: DataTypes.INTEGER,
      field: 'doctor_id',
      allowNull: false,
    },
    patientId: {
      type: DataTypes.INTEGER,
      field: 'patient_id',
      allowNull: false,
    },
    appointmentStatusId: {
      type: DataTypes.INTEGER,
      field: 'appointment_status_id',
      allowNull: false,
    },
    appointmentCreatedAt: {
      type: DataTypes.DATE,
      field: 'created_at',
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    appointmentUpdatedAt: {
      type: DataTypes.DATE,
      field: 'updated_at',
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: 'Appointment',
    tableName: 'appointments',
    timestamps: false,
  }
);

module.exports = Appointment;

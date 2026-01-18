const { Model, DataTypes } = require('sequelize');
const sequelize = require('../database/dbConfig');

class MedicalRecord extends Model {}

MedicalRecord.init(
  {
    medicalRecordId: {
      type: DataTypes.INTEGER,
      field: 'medical_record_id',
      primaryKey: true,
      autoIncrement: true,
    },
    appointmentId: {
      type: DataTypes.INTEGER,
      field: 'appointment_id',
      allowNull: false,
    },
    diagnosisText: {
      type: DataTypes.TEXT,
      field: 'diagnosis_text',
      allowNull: false,
    },
    medicalRecordCreatedAt: {
      type: DataTypes.DATE,
      field: 'created_at',
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: 'MedicalRecord',
    tableName: 'medical_records',
    timestamps: false,
  }
);

module.exports = MedicalRecord;

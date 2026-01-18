const express = require('express');
const MedicalRecordRepository = require('../repositories/MedicalRecordRepository');
const AppointmentRepository = require('../repositories/AppointmentRepository');
const MedicalRecordService = require('../services/MedicalRecordService');
const MedicalRecordController = require('../controllers/MedicalRecordController');
const authenticate = require('../middlewares/authenticate');
const checkRolePermission = require('../middlewares/checkRolePermission');
const { insertMedicalRecordValidator } = require('../validators/medicalRecordValidator');
const validateRequest = require('../middlewares/validateRequest');
const errorCatcher = require('../middlewares/errorCatcher');
const router = express.Router();

const medicalRecordRepository = new MedicalRecordRepository();
const appointmentRepository = new AppointmentRepository()
const medicalRecordService = new MedicalRecordService(medicalRecordRepository,appointmentRepository);
const medicalRecordController = new MedicalRecordController(medicalRecordService);

router.post('/insertMedRecord',authenticate,checkRolePermission('insert_medical_record'),insertMedicalRecordValidator,validateRequest,errorCatcher(medicalRecordController.insertMedicalRecordController.bind(medicalRecordController)));

module.exports = router;
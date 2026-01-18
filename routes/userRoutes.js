const express = require('express');
const UserRepository = require('../repositories/UserRepository');
const UserService = require('../services/UserService');
const UserController = require('../controllers/UserController');
const authenticate = require('../middlewares/authenticate');
const checkRolePermission = require('../middlewares/checkRolePermission');
const errorCatcher = require('../middlewares/errorCatcher');
const { registerDoctorValidator, updatePatientInfoValidator, deletePatientValidator } = require('../validators/userValidator');
const validateRequest = require('../middlewares/validateRequest');
const router = express.Router();

const userRepositoy = new UserRepository();
const userService = new UserService(userRepositoy);
const userController = new UserController(userService);

router.get('/getPatients',authenticate,checkRolePermission('get_patients'),errorCatcher(userController.getAllPatientsController.bind(userController)));
router.get('/getDoctors',authenticate,checkRolePermission('get_doctors'),errorCatcher(userController.getAllDoctorsController.bind(userController)));
router.post('/insertDoctor',authenticate,checkRolePermission('register_doctors'),registerDoctorValidator,validateRequest,errorCatcher(userController.registerDoctorController.bind(userController)));
router.put('/updatePatientInfo/:patientId',authenticate,checkRolePermission('update_patient_profile'),updatePatientInfoValidator,validateRequest,errorCatcher(userController.updatePatientInfoController.bind(userController)))
router.delete('/deletePatient/:patientId',authenticate,checkRolePermission('delete_patient'),deletePatientValidator,validateRequest,errorCatcher(userController.deletePatientController.bind(userController)));
module.exports = router;
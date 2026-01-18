const express = require('express');
const AppointmentRepository = require('../repositories/AppointmentRepository');
const AppointmentService = require('../services/AppointmentService');
const AppointmentController = require('../controllers/AppointmentController');
const authenticate = require('../middlewares/authenticate');
const checkRolePermission = require('../middlewares/checkRolePermission');
const { insertAppointmentValidator, confirmSentAppointmentValidator, cancelSentAppointmentValidator, getDoctorAppointmentsValidator } = require('../validators/appointmentValidator');
const validateRequest = require('../middlewares/validateRequest');
const errorCatcher = require('../middlewares/errorCatcher');
const router = express.Router();

const appointmentRepository = new AppointmentRepository();
const appointmentService = new AppointmentService(appointmentRepository);
const appointmentController = new AppointmentController(appointmentService);

router.get('/getDoctorAppointments/:dId',authenticate,checkRolePermission('get_all_doctor_appointments'),getDoctorAppointmentsValidator,validateRequest,errorCatcher(appointmentController.getDoctorAppointmentsController.bind(appointmentController)));
router.post('/insertAppointment',authenticate,checkRolePermission('book_appointment'),insertAppointmentValidator,validateRequest,errorCatcher(appointmentController.insertAppointmentController.bind(appointmentController)));
router.put('/confirmAppointment/:aId',authenticate,checkRolePermission('confirm_booking_appointment'),confirmSentAppointmentValidator,validateRequest,errorCatcher(appointmentController.confirmSentAppointmentController.bind(appointmentController)));
router.put('/cancelAppointment/:aId',authenticate,checkRolePermission('cancel_booking_appointment'),cancelSentAppointmentValidator,validateRequest, errorCatcher(appointmentController.cancelSentAppointmentController.bind(appointmentController)));
module.exports = router;
const express = require('express');
const ScheduleRepository = require('../repositories/ScheduleRepository');
const DoctorScheduleRepository = require('../repositories/DoctorScheduleRepository');
const ScheduleService = require('../services/ScheduleService');
const ScheduleController = require('../controllers/ScheduleController');
const authenticate = require('../middlewares/authenticate');
const checkRolePermission = require('../middlewares/checkRolePermission');
const { insertScheduleValidator, getScheduleByIdValidator } = require('../validators/scheduleValidator');
const validateRequest = require('../middlewares/validateRequest');
const errorCatcher = require('../middlewares/errorCatcher');
const router = express.Router();


const scheduleRepository = new ScheduleRepository();
const doctorScheduleRepository = new DoctorScheduleRepository();
const scheduleService = new ScheduleService(scheduleRepository,doctorScheduleRepository);
const scheduleController = new ScheduleController(scheduleService);
router.post('/insertSchedule/:dId',authenticate,checkRolePermission('set_schedule'),insertScheduleValidator,validateRequest,errorCatcher(scheduleController.insertScheduleController.bind(scheduleController)));
router.get('/getSchedulesById/:dId',authenticate,checkRolePermission('view_all_doctor_schedules'),getScheduleByIdValidator,validateRequest,errorCatcher(scheduleController.getScheduleByIdController.bind(scheduleController)));
module.exports = router;
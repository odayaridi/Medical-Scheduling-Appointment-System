const User = require('./User');
const Role = require('./Role');
const Permission = require('./Permission');
const RolePermission = require('./RolePermission');
const Appointment = require('./Appointment');
const AppointmentStatus = require('./AppointmentStatus');
const MedicalRecord = require('./MedicalRecord');
const Schedule = require('./Schedule');
const DoctorSchedule = require('./DoctorSchedule');
const Weekday = require('./WeekDay');


// Define associations manually (unidirectional)
// User belongsTo Role
User.belongsTo(Role, {
  foreignKey: 'role_id',
  as: 'role',
});

// RolePermission belongsTo Role and Permission
RolePermission.belongsTo(Role, {
  foreignKey: 'role_id',
  as: 'role',
});

RolePermission.belongsTo(Permission, {
  foreignKey: 'permission_id',
  as: 'permission',
});

// Appointment belongsTo AppointmentStatus
Appointment.belongsTo(AppointmentStatus, {
  foreignKey: 'appointment_status_id',
  as: 'appointmentStatus',
});

MedicalRecord.belongsTo(Appointment, {
  foreignKey: 'appointment_id',
  as:'Appointment'
});

// Schedule.belongsTo(User, {
//   foreignKey: 'doctor_id',
//   as: 'doctor',
// });

// DoctorSchedule belongsTo Schedule
DoctorSchedule.belongsTo(Schedule, {
  foreignKey: 'schedule_id',
  as: 'schedule',
});

// DoctorSchedule belongsTo User (doctor)
DoctorSchedule.belongsTo(User, {
  foreignKey: 'doctor_id',
  as: 'doctor',
});

// Appointment belongs to Patient (User)
Appointment.belongsTo(User, {
  foreignKey: 'patient_id',
  as: 'patient',
});

// Appointment belongs to Doctor (User)
Appointment.belongsTo(User, {
  foreignKey: 'doctor_id',
  as: 'doctor',
});


Schedule.belongsTo(Weekday, {
  foreignKey: 'weekday_id',
  as: 'weekday',
});

module.exports = {
  User,
  Role,
  Permission,
  RolePermission,
  Appointment,
  AppointmentStatus,
};

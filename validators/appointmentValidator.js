const { body, param, query } = require("express-validator");
exports.insertAppointmentValidator = [
  query("doctorId")
    .notEmpty()
    .withMessage("Doctor Id cannot be empty")
    .isInt()
    .withMessage("Doctor Id should be an integer"),

  query("patientId")
    .notEmpty()
    .withMessage("Patient Id cannot be empty")
    .isInt()
    .withMessage("Patient Id should be an integer"),
];

exports.confirmSentAppointmentValidator = [
  param("aId")
    .notEmpty()
    .withMessage("Appointment Id cannot be empty")
    .isInt()
    .withMessage("Appointment Id should be an integer"),
];

exports.cancelSentAppointmentValidator = [
  param("aId")
    .notEmpty()
    .withMessage("Appointment Id cannot be empty")
    .isInt()
    .withMessage("Appointment Id should be an integer"),
];


exports.getDoctorAppointmentsValidator = [
     param("dId")
    .notEmpty()
    .withMessage("Doctor Id cannot be empty")
    .isInt()
    .withMessage("Doctor Id should be an integer"),
]
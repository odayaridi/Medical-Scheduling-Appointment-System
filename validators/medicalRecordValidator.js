const { body, query, param } = require("express-validator");
exports.insertMedicalRecordValidator = [
  body("appointmentId")
    .notEmpty()
    .withMessage("Appointment id cannot be empty")
    .isInt()
    .withMessage("Appointment id should be an integer"),

  body("diagnosisText")
  .notEmpty()
  .withMessage("Appointment id cannot be empty"),
];

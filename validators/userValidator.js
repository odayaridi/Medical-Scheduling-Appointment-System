const {body,query,param} = require('express-validator');

exports.registerDoctorValidator = [
    body("doctorFirstName")
    .notEmpty()
    .withMessage("First Name should not be empty")
    .isString()
    .withMessage("First Name must consist of letters"),

  body("doctorLastName")
    .notEmpty()
    .withMessage("Last Name should not be empty")
    .isString()
    .withMessage("Last Name must consist of letters"),

  body("doctorEmail")
    .notEmpty()
    .withMessage("Email should not be empty")
    .isEmail()
    .withMessage("Invalid Email Format"),

  body("doctorPassword")
    .notEmpty()
    .withMessage("Password should not be empty")
    .isLength({ min: 6 })
    .withMessage("Password should consist at least of 6 characters"),

  body("doctorPhoneNumber")
    .notEmpty()
    .withMessage("Phone Number should not be empty")
    .isNumeric()
    .withMessage("Phone number should only contain numbers"),
]


exports.updatePatientInfoValidator = [
  param("patientId")
  .notEmpty()
  .withMessage("Patient id should not be empty")
  .isInt()
  .withMessage("Patient id should be an integer"),

  body("patientFirstName")
    .notEmpty()
    .withMessage("First Name should not be empty")
    .isString()
    .withMessage("First Name must consist of letters"),

  body("patientLastName")
    .notEmpty()
    .withMessage("Last Name should not be empty")
    .isString()
    .withMessage("Last Name must consist of letters"),

  body("patientEmail")
    .notEmpty()
    .withMessage("Email should not be empty")
    .isEmail()
    .withMessage("Invalid Email Format"),

  body("patientPassword")
    .notEmpty()
    .withMessage("Password should not be empty")
    .isLength({ min: 6 })
    .withMessage("Password should consist at least of 6 characters"),

  body("patientPhoneNumber")
    .notEmpty()
    .withMessage("Phone Number should not be empty")
    .isNumeric()
    .withMessage("Phone number should only contain numbers"),
]

exports.deletePatientValidator = [
  param("patientId")
  .notEmpty()
  .withMessage('Patient id cannot be empty')
  .isInt()
  .withMessage('Patient id should be an integer')
]
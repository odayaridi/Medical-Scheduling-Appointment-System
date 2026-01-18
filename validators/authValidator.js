const { body, query, param } = require("express-validator");

exports.registerUserValidator = [
  body("userFirstName")
    .notEmpty()
    .withMessage("First Name should not be empty")
    .isString()
    .withMessage("First Name must consist of letters"),

  body("userLastName")
    .notEmpty()
    .withMessage("Last Name should not be empty")
    .isString()
    .withMessage("Last Name must consist of letters"),

  body("userEmail")
    .notEmpty()
    .withMessage("Email should not be empty")
    .isEmail()
    .withMessage("Invalid Email Format"),

  body("userPassword")
    .notEmpty()
    .withMessage("Password should not be empty")
    .isLength({ min: 6 })
    .withMessage("Password should consist at least of 6 characters"),

  body("userPhoneNumber")
    .notEmpty()
    .withMessage("Phone Number should not be empty")
    .isNumeric()
    .withMessage("Phone number should only contain numbers"),

  body("userRoleId")
    .notEmpty()
    .withMessage("Role Id is should not be empty")
    .isInt()
    .withMessage("Role Id should be an integer")
];

exports.authenticateUserValidator = [
   body("userEmail")
    .notEmpty()
    .withMessage("Email should not be empty")
    .isEmail()
    .withMessage("Invalid Email Format"),

  body("userPassword")
    .notEmpty()
    .withMessage("Password should not be empty")
    .isLength({ min: 6 })
    .withMessage("Password should consist at least of 6 characters"),
];

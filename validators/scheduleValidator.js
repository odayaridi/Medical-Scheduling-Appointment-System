const { body, param, query } = require("express-validator");
const { parse, isValid, format } = require("date-fns");

exports.insertScheduleValidator = [
  param("dId")
    .notEmpty()
    .withMessage("Doctor Id cannot be empty")
    .isInt()
    .withMessage("Doctor Id should be an integer"),

  body("weekdayId")
    .notEmpty()
    .withMessage("Weekday Id cannot be empty")
    .isInt()
    .withMessage("Weekday Id should be an integer"),

  body("startTime")
    .notEmpty()
    .withMessage("Start Time cannot be empty")
    .custom((value) => {
      // parse time string using date-fns, format 'HH:mm:ss'
      const parsedTime = parse(value, "HH:mm:ss", new Date());
      if (!isValid(parsedTime)) {
        throw new Error("Start Time must be a valid time in HH:mm:ss format");
      }
      return true;
    }),

  body("endTime")
    .notEmpty()
    .withMessage("End Time cannot be empty")
    .custom((endTime, { req }) => {
      const parsedEnd = parse(endTime, "HH:mm:ss", new Date());
      if (!isValid(parsedEnd)) {
        throw new Error("End Time must be a valid time in HH:mm:ss format");
      }

      const startTime = req.body.startTime;
      if (!startTime) return true; // let startTime validation handle missing startTime

      const parsedStart = parse(startTime, "HH:mm:ss", new Date());

      if (!isValid(parsedStart)) return true; // let startTime validation handle invalid

      if (parsedEnd <= parsedStart) {
        throw new Error("End Time must be after Start Time");
      }
      return true;
    }),
];

 exports.getScheduleByIdValidator = [
  param("dId")
    .notEmpty()
    .withMessage("Doctor Id cannot be empty")
    .isInt()
    .withMessage("Doctor Id should be an integer"),
];

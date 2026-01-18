const DoctorSchedule = require("../models/DoctorSchedule");
const Schedule = require("../models/Schedule");
const User = require("../models/User");
const Weekday = require("../models/WeekDay");

class ScheduleRepository {
  constructor() {}

  async insertScheduleRepo(schedule) {
    const result = await Schedule.create({
      weekdayId: schedule.weekdayId,
      startTime: schedule.startTime,
      endTime: schedule.endTime,
    });
    return result;
  }

  async checkScheduleExistsRepo(schedule) {
    const result = await Schedule.findOne({
      where: {
        weekdayId: schedule.weekdayId,
        startTime: schedule.startTime,
        endTime: schedule.endTime,
      },
    });
    return result;
  }

 
}

module.exports = ScheduleRepository;

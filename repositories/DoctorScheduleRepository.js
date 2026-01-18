const DoctorSchedule = require("../models/DoctorSchedule");
const Schedule = require("../models/Schedule");
const Weekday = require("../models/WeekDay");

class DoctorScheduleRepository{
    constructor(){

    }

    async insertDoctorScheduleRepo(scheduleId,doctorId){
        const result = await DoctorSchedule.create({
            scheduleId,
            doctorId
        });
        return result;
    }

     async getDoctorSchedulesByIdRepo(doctorId) {
    const result = await DoctorSchedule.findAll({
      where: { doctor_id: doctorId },
      include: [
        {
          model: Schedule,
          as: "schedule",
          attributes: ["startTime", "endTime"],
          include: [
            {
              model: Weekday,
              as: "weekday",
              attributes: ["weekdayName"],
            },
          ],
        },
      ],
      attributes: [], 
    });
    return result;
  }
}

module.exports = DoctorScheduleRepository;
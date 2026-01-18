const properScheduleDto = require("../dtos/scheduleDto");

class ScheduleService{
    constructor(scheduleRepository,doctorScheduleRepository){
        this.scheduleRepository = scheduleRepository;
        this.doctorScheduleRepository = doctorScheduleRepository;
    }

    async insertScheduleService(schedule,doctorId){
        let scheduleId;
        const scheduleExists = await this.scheduleRepository.checkScheduleExistsRepo(schedule);
        if(scheduleExists){
            scheduleId = scheduleExists.scheduleId
        }
        else{
            const newSchedule = await this.scheduleRepository.insertScheduleRepo(schedule);
            scheduleId = newSchedule.scheduleId;
        }
        await this.doctorScheduleRepository.insertDoctorScheduleRepo(scheduleId,doctorId);
    }


    async getSchedulesByIdService(doctorId){
        const response = await this.doctorScheduleRepository.getDoctorSchedulesByIdRepo(doctorId);
        const formattedResponse = response.map((schedule)=>{
            return properScheduleDto(schedule.toJSON());
        })
        return formattedResponse;
    }
}

module.exports = ScheduleService;
class ScheduleController {
    constructor(scheduleService) {
        this.scheduleService = scheduleService;
    }

    async insertScheduleController(req, res) {
        const schedule = req.body;
        const { dId } = req.params;
        await this.scheduleService.insertScheduleService(schedule, dId)
        res.status(201).json({ success: 'true', message: "Doctor's schedule inserted successfullty" });
    }

    async getScheduleByIdController(req,res){
        const { dId } = req.params;
        const data = await this.scheduleService.getSchedulesByIdService(dId);
        if(data.length === 0){
             res.status(200).json({ success: 'true', message: "No schedules for this doctor exist to delete",data });
        }
        else{
              res.status(200).json({ success: 'true', message: "Doctor's schedule(s) retrieved successfullty",data });
        }
    }
}

module.exports = ScheduleController;
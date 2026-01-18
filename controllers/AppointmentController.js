class AppointmentController {
    constructor(appointmentService) {
        this.appointmentService = appointmentService;
    }

    async getDoctorAppointmentsController(req,res){
        const { dId } = req.params;
        const data = await this.appointmentService.getDoctorAppointmentsService(dId);
        if(data.length>0){
              res.status(200).json({ success: 'true', message: " Doctor's appointements are retrieved successfully", data });
        }
        else{
            res.status(200).json({ success: 'true', message: "No appointements for this doctor exist to retrieve", data });
        }
    }

    async insertAppointmentController(req, res) {
        const { patientId, doctorId } = req.query;
        const data = await this.appointmentService.insertAppointmentService(doctorId, patientId);
        res.status(201).json({ success: 'true', message: "Appointement sent to doctor to be approved", data });
    }

    async confirmSentAppointmentController(req, res) {
        const { aId } = req.params;
        await this.appointmentService.confirmSentAppointmentService(aId);
        res.status(200).json({ success: 'true', message: "Appointement Booking confirmed successfully" });;
    }

    async cancelSentAppointmentController(req, res) {
        const { aId } = req.params;
        await this.appointmentService.cancelSentAppointmentService(aId);
        res.status(200).json({ success: 'true', message: "Appointement Booking cancelled successfully" });
    }

}

module.exports = AppointmentController;
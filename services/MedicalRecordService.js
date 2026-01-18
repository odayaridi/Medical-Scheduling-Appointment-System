const HttpError = require("../utils/HttpError");

class MedicalRecordService{
    constructor(medicalRecordRepository,appointmentRepository){
        this.medicalRecordRepository = medicalRecordRepository;
        this.appointmentRepository = appointmentRepository;
    }

    async insertMedicalRecordService(medRecord){
        const checkAppointmentConfirm = await this .appointmentRepository.checkAppointmentConfirmationRepo(medRecord.appointmentId);
        if(!checkAppointmentConfirm){
            throw new HttpError('Invalid Appointment',400);
        }
        if(checkAppointmentConfirm.appointmentStatusId == 1 || checkAppointmentConfirm.appointmentStatusId == 3){
            throw new HttpError('Appointment is not confirmed. You cannot create a medical record for it',400);
        }
        const response = await this.medicalRecordRepository.insertMedicalRecordRepo(medRecord);
        return response.toJSON();
    }
}

module.exports = MedicalRecordService;
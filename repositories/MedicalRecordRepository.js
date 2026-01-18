const MedicalRecord = require("../models/MedicalRecord");

class MedicalRecordRepository {
    constructor(){
    }

    async insertMedicalRecordRepo(medRecord){
        const result = await MedicalRecord.create({
            appointmentId:medRecord.appointmentId,
            diagnosisText: medRecord.diagnosisText,
        })
        return result;
    }
}
module.exports = MedicalRecordRepository;
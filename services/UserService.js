const { toDoctorDto } = require("../dtos/userDto");
const HttpError = require("../utils/HttpError");


class UserService{
    constructor(userRepositoy){
        this.userRepositoy = userRepositoy;
    }

    async updatePatientInfoService(patientId,patient){
        const patientExists = await this.userRepositoy.getPatientByIdRepo(patientId);
        if(!patientExists){
            throw new HttpError('Patient does not exist to update his/her fields',404)
        }
        await this.userRepositoy.updatePatientInfoRepo(patientId,patient);
    }

    async getAllPatientsService(){
        const response = await this.userRepositoy.getAllPatientsRepo();
        const formattedResponse = response.map((res)=>{return res.toJSON()});
        return formattedResponse;
    }

    async getAllDoctorsService(){
        const response = await this.userRepositoy.getAllDoctorsRepo();
        const formattedResponse = response.map((res)=>{return res.toJSON()});
        return formattedResponse;
    }

    async registerDoctorService(doctor){
        const existingDoctor = await this.userRepositoy.getDoctorByEmailRepo(doctor.doctorEmail);
        if(existingDoctor){
            throw new HttpError('Doctor already exists',400);
        }
        const response = await this.userRepositoy.registerDoctorRepo(doctor);
        if(!response){
            throw new HttpError();
        }
        const formattedResponse =  toDoctorDto(response.toJSON());
        return formattedResponse;
    }

    async deletePatientService(patientId){
        const patientExists = await this.userRepositoy.getPatientByIdRepo(patientId);
        if(!patientExists){
            throw new HttpError('Patient does not exist to update his/her fields',404)
        }
        const response = await this.userRepositoy.deletePatientRepo(patientId);
        if(response === 0){
            throw new HttpError();
        }
    }
}

module.exports = UserService;
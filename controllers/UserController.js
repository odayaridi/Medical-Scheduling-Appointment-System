class UserController {
    constructor(userService){
        this.userService = userService;
    }

    async getAllPatientsController(req,res){
        const data = await this.userService.getAllPatientsService();
        if(data.length > 0){
            res.status(200).json({success:'true',message:'Patients retrieved successfully',data})
        }
        else{
             res.status(200).json({success:'true',message:'No patients exist to retrieve',data})
        }
    }


    async updatePatientInfoController(req,res){
        const { patientId } = req.params;
        const patient = req.body;
        await this.userService.updatePatientInfoService(patientId,patient);
         res.status(200).json({success:'true',message:'Patient Info updated successfully'})
    }


    async getAllDoctorsController(req,res){
        const data = await this.userService.getAllDoctorsService();
        if(data.length > 0){
            res.status(200).json({success:'true',message:'Doctors retrieved successfully',data})
        }
        else{
             res.status(200).json({success:'true',message:'No doctors exist to retrieve',data})
        }
    }

    async registerDoctorController(req,res){
        const doctor = req.body;
        const data = await this.userService.registerDoctorService(doctor);
        res.status(201).json({success:'true',message:'Doctor inserted successfully',data})
    }

    async deletePatientController(req,res){
        const {patientId} = req.params;
        await this.userService.deletePatientService(patientId);
        res.status(204).send();
    }
}

module.exports = UserController;
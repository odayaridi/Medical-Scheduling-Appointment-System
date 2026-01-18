class MedicalRecordController {
  constructor(medicalRecordService) {
    this.medicalRecordService = medicalRecordService;
  }

  async insertMedicalRecordController(req, res) {
    const medRecord = req.body;
    const data = await this.medicalRecordService.insertMedicalRecordService(medRecord);
    res.status(201).json({ success: "true", message: "Medical record is created successfully for this patient", data });
  }
}

module.exports = MedicalRecordController;
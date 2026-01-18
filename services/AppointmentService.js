const HttpError = require("../utils/HttpError");

class AppointmentService {
  constructor(appointmentRepository) {
    this.appointmentRepository = appointmentRepository;
  }

  async getDoctorAppointmentsService(doctorId) {
    const response = await this.appointmentRepository.getDoctorAppointmentsRepo(
      doctorId
    );
    const formattedResponse = response.map((app) => {
      const json = app.toJSON();
      return {
        appointmentId: json.appointmentId,
        patientName: json.patient.patientName,
        appointmentStatusName: json.appointmentStatus.appointmentStatusName,
        createdAt: json.createdAt
      };
    });
    return formattedResponse;
  }

  async insertAppointmentService(doctorId, patientId) {
    const response = await this.appointmentRepository.insertAppointmentRepo(
      doctorId,
      patientId
    );
    const formattedResponse = response.toJSON();
    return formattedResponse;
  }

 
  async confirmSentAppointmentService(aId) {
    const response = await this.appointmentRepository.confirmSentAppointmentRepo(aId);
    if (response.affectedRows == 0) {
      throw new HttpError(
        "Error happened while confirming the booking appointment",
        400
      );
    }
  }

  async cancelSentAppointmentService(aId) {
    const response = await this.appointmentRepository.cancelSentAppointmentRepo(
      aId
    );
    if (response.affectedRows == 0) {
      throw new HttpError(
        "Error happened while cancelling the booking appointment",
        400
      );
    }
  }
}

module.exports = AppointmentService;

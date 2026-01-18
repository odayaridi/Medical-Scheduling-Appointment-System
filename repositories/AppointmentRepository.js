const sequelize = require("../database/dbConfig");
const Appointment = require("../models/Appointment");
const AppointmentStatus = require("../models/AppointmentStatus");
const User = require("../models/User");

class AppointmentRepository {
  constructor() {}

  async getDoctorAppointmentsRepo(doctorId) {
    const result = await Appointment.findAll({
      where: {
        doctorId: doctorId,
      },
      attributes: ["appointmentId", ["created_at", "createdAt"]],
      include: [
        {
          model: User,
          as: "patient",
          where: {
            isDeleted: false,
          },
          attributes: [
            [
              sequelize.fn(
                "CONCAT",
                sequelize.col("patient.user_first_name"),
                " ",
                sequelize.col("patient.user_last_name")
              ),
              "patientName",
            ],
          ],
          required: true,
        },
        {
          model: AppointmentStatus,
          as: "appointmentStatus",
          attributes: ["appointmentStatusName"],
        },
      ],
    });

    return result;
  }

  async insertAppointmentRepo(doctorId, patientId) {
    const result = await Appointment.create({
      doctorId: doctorId,
      patientId: patientId,
      appointmentStatusId: 1,
    });
    return result;
  }

  async checkAppointmentConfirmationRepo(aId) {
    const result = await Appointment.findByPk(aId, {
      attributes: ["appointmentStatusId"], // maps to appointment_status_id in DB
    });
    return result;
  }

  async confirmSentAppointmentRepo(appointmentId) {
    const [result] = await Appointment.update(
      { appointmentStatusId: 2 },
      { where: { appointmentId } }
    );
    return result;
  }

  async cancelSentAppointmentRepo(appointmentId) {
    const [result] = await Appointment.update(
      { appointmentStatusId: 3 },
      { where: { appointmentId } }
    );
    return result;
  }
}

module.exports = AppointmentRepository;

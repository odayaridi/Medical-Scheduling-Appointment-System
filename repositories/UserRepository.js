const User = require("../models/User");
const bcrypt = require("bcryptjs");

class UserRepository {
  constructor() {}

  async getPatientByIdRepo(patientId) {
    const result = await User.findOne({
      where: {
        userId: patientId,
        userRoleId: 3, // ensure it's a patient
        isDeleted: 0,
      },
    });
    return result;
  }

  async getAllPatientsRepo() {
    const result = await User.findAll({
      where: {
        isDeleted: 0,
        userRoleId: 3,
      },
    });
    return result;
  }

  async updatePatientInfoRepo(patientId, patient) {
    const hashedPass = await bcrypt.hash(patient.patientPassword, 10);
    const [result] = await User.update(
      {
        userFirstName: patient.patientFirstName,
        userLastName: patient.patientLastName,
        userEmail: patient.patientEmail,
        userPassword: hashedPass,
        userPhoneNumber: patient.patientPhoneNumber,
      },
      { where: { userId: patientId } }
    );
    return result;
  }

  async getAllDoctorsRepo() {
    const result = await User.findAll({
      where: {
        isDeleted: 0,
        userRoleId: 2,
      },
    });
    return result;
  }

  async getPatientByEmailRepo(email) {
    const result = User.findOne({
      where: {
        userEmail: email,
        userRoleId: 3,
        isDeleted: 0,
      },
    });
    return result;
  }

  async registerDoctorRepo(doctor) {
    const hashedPass = await bcrypt.hash(doctor.doctorPassword, 10);
    const result = await User.create({
      userFirstName: doctor.doctorFirstName,
      userLastName: doctor.doctorLastName,
      userEmail: doctor.doctorEmail,
      userPassword: hashedPass,
      userPhoneNumber: doctor.doctorPhoneNumber,
      userRoleId: 2,
    });
    return result;
  }

  async getDoctorByEmailRepo(email) {
    const result = User.findOne({
      where: {
        userEmail: email,
        userRoleId: 2,
        isDeleted: 0,
      },
    });
    return result;
  }

  async deletePatientRepo(patientId) {
  const [result] = await User.update(
    {
      isDeleted: true, // equivalent to setting is_deleted = 1
    },
    {
      where: {
        userId: patientId,
      },
    }
  );
  return result; // number of rows affected
}

}

module.exports = UserRepository;

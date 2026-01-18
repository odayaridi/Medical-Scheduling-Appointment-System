function toUserDto(user) {
  return {
    userFirstName: user.userFirstName,
    userLastName: user.userLastName,
    userEmail: user.userEmail
  };
}


function toDoctorDto(doctor) {
  return {
    doctorFirstName: doctor.userFirstName,
    doctorLastName: doctor.userLastName,
    doctorEmail: doctor.userEmail
  };
}

module.exports = {toUserDto, toDoctorDto};

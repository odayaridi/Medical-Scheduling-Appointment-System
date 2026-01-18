const User = require("../models/User");
const bcrypt = require('bcryptjs')
class AuthRepository {
  constructor() {}

  async registerUserRepo(user) {
    const hashedPass = await bcrypt.hash(user.userPassword, 10);
    const newUser = await User.create({
      userFirstName: user.userFirstName,
      userLastName: user.userLastName,
      userEmail: user.userEmail,
      userPassword: hashedPass,
      userPhoneNumber: user.userPhoneNumber,
      userRoleId: user.userRoleId
    });
    return newUser;
  }

  async authenticateUserRepo(user){
    const result = User.findOne(({ where: { userEmail: user.userEmail } }));
    return result;
  }
}


module.exports = AuthRepository;
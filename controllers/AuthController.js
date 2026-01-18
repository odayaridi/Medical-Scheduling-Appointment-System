const { toUserDto } = require("../dtos/userDto");
const HttpError = require("../utils/HttpError");
const bcrypt = require('bcryptjs')
class AuthController {
  constructor(authService) {
    this.authService = authService;
  }

  async registerUserController(req, res) {
    const user = req.body;
    const data = await this.authService.registerUserService(user);
    res
      .status(201)
      .json({ success: "true", message: "User registered successfully", data });
  }

  async authenticateUserController(req, res) {
    const { userEmail, userPassword } = req.body;
    const data = await this.authService.authenticateUserService({ userEmail });
    const isMatch = await bcrypt.compare(userPassword, data.userPassword);
    if (!isMatch) {
      throw new HttpError("Invalid credentials", 401);
    }
    req.session.regenerate((err) => {
        if(err){
            throw new HttpError('Session Regeneration failed',500)
        }
      req.session.user = {
        userId: data.userId,
        roleId: data.userRoleId,
      };

      res.status(200).json({
        success: true,
        message: "User logged in successfully",
        data: toUserDto(data.toJSON()),
      });
    });
  }
}

module.exports = AuthController;

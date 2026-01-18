const { toUserDto } = require("../dtos/userDto");
const HttpError = require("../utils/HttpError");

class AuthService {
  constructor(authRepository,userRepository) {
    this.authRepository = authRepository;
    this.userRepository = userRepository;
  }

  async registerUserService(user){
        const patient =  await this.userRepository.getPatientByEmailRepo(user.userEmail);
        if(patient){
          throw new HttpError('Patient already exists',400);
        }
        const response = await this.authRepository.registerUserRepo(user);
        const formattedResponse = toUserDto(response.toJSON());
        return formattedResponse;
  }

  async authenticateUserService(user){
     const response = await this.authRepository.authenticateUserRepo(user);
     if(!response){
      throw new HttpError('User not found with these credentials',404);
     }

    return response;
  }
}

module.exports = AuthService;
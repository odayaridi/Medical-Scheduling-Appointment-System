const express = require('express');
const AuthRepository = require('../repositories/AuthRepository');
const AuthService = require('../services/AuthService');
const AuthController = require('../controllers/AuthController');
const { registerUserValidator, authenticateUserValidator } = require('../validators/authValidator');
const validateRequest = require('../middlewares/validateRequest');
const errorCatcher = require('../middlewares/errorCatcher');
const UserRepository = require('../repositories/UserRepository');

const router = express.Router();


const authRepository = new AuthRepository();
const userRepository = new UserRepository();
const authService = new AuthService(authRepository,userRepository);
const authController = new AuthController(authService);
router.post('/register',registerUserValidator,validateRequest,errorCatcher(authController.registerUserController.bind(authController)));
router.post('/login',authenticateUserValidator,validateRequest,errorCatcher(authController.authenticateUserController.bind(authController)));
module.exports = router;
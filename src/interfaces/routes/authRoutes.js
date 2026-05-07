const express = require('express');
const AuthController = require('../controllers/AuthController');
const AuthUseCase = require('../../application/use-cases/AuthUseCase');
const UserRepository = require('../../infrastructure/repositories/UserRepository');
const authService = require('../../infrastructure/services/AuthService');

const router = express.Router();

// Inyección de dependencias manual
const userRepository = new UserRepository();
const authUseCase = new AuthUseCase(userRepository, authService);
const authController = new AuthController(authUseCase);

// Rutas
router.post('/register', (req, res) => authController.register(req, res));
router.post('/login', (req, res) => authController.login(req, res));

module.exports = router;
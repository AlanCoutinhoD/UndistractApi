const express = require('express');
const SesionController = require('../controllers/SesionController');
const SesionUseCase = require('../../application/use-cases/SesionUseCase');
const SesionRepository = require('../../infrastructure/repositories/SesionRepository');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();
const sesionRepository = new SesionRepository();
const sesionUseCase = new SesionUseCase(sesionRepository);
const sesionController = new SesionController(sesionUseCase);

router.use(authMiddleware);

router.post('/', (req, res) => sesionController.create(req, res));

module.exports = router;
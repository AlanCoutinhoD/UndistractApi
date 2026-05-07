const express = require('express');
const EscaneoController = require('../controllers/EscaneoController');
const EscaneoUseCase = require('../../application/use-cases/EscaneoUseCase');
const EscaneoRepository = require('../../infrastructure/repositories/EscaneoRepository');
const SesionRepository = require('../../infrastructure/repositories/SesionRepository');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

const sesionRepository = new SesionRepository();
const escaneoRepository = new EscaneoRepository();
const escaneoUseCase = new EscaneoUseCase(escaneoRepository, sesionRepository);
const escaneoController = new EscaneoController(escaneoUseCase);

router.use(authMiddleware);

router.post('/', (req, res) => escaneoController.registrar(req, res));

module.exports = router;
const express = require('express');
const HorarioController = require('../controllers/HorarioController');
const HorarioUseCase = require('../../application/use-cases/HorarioUseCase');
const HorarioRepository = require('../../infrastructure/repositories/HorarioRepository');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

const horarioRepository = new HorarioRepository();
const horarioUseCase = new HorarioUseCase(horarioRepository);
const horarioController = new HorarioController(horarioUseCase);

router.use(authMiddleware); // Todas las rutas de horarios requieren token JWT

// Rutas
router.post('/', (req, res) => horarioController.create(req, res));
router.get('/clase/:id_clase', (req, res) => horarioController.getByClase(req, res));

module.exports = router;
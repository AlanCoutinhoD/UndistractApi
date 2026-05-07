const express = require('express');
const ClassController = require('../controllers/ClassController');
const ClassUseCase = require('../../application/use-cases/ClassUseCase');
const ClassRepository = require('../../infrastructure/repositories/ClassRepository');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

const classRepository = new ClassRepository();
const classUseCase = new ClassUseCase(classRepository);
const classController = new ClassController(classUseCase);

// Aplicar middleware de autenticación a todas las rutas de este router
router.use(authMiddleware);

// Definición de rutas
router.post('/', (req, res) => classController.create(req, res));
router.get('/', (req, res) => classController.getAll(req, res));
router.get('/mis-clases', (req, res) => classController.getMyClasses(req, res));

module.exports = router;
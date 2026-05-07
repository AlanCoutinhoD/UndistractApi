class ClassController {
  constructor(classUseCase) {
    this.classUseCase = classUseCase;
  }

  async create(req, res) {
    try {
      const { nombre_materia, grupo } = req.body;
      const usuarioAutenticado = req.user; // Obtenido gracias al authMiddleware
      
      const nuevaClase = await this.classUseCase.createClass(nombre_materia, grupo, usuarioAutenticado);
      res.status(201).json({ message: 'Clase creada exitosamente', clase: nuevaClase });
    } catch (error) {
      // Si el error es por permisos mandamos un 403 Forbidden
      res.status(403).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const clases = await this.classUseCase.getAllClasses();
      res.status(200).json(clases);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener las clases' });
    }
  }

  async getMyClasses(req, res) {
    try {
      const clases = await this.classUseCase.getClassesByProfesor(req.user.id_usuario);
      res.status(200).json(clases);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener tus clases' });
    }
  }
}

module.exports = ClassController;
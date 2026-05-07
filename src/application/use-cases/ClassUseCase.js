const Clase = require('../../domain/entities/Clase');

class ClassUseCase {
  constructor(classRepository) {
    this.classRepository = classRepository;
  }

  async createClass(nombre_materia, grupo, usuarioAutenticado) {
    if (usuarioAutenticado.rol !== 'profesor') {
      throw new Error('Solo los profesores tienen permiso para crear clases');
    }
    const nuevaClase = new Clase(null, nombre_materia, grupo, usuarioAutenticado.id_usuario, true);
    return await this.classRepository.save(nuevaClase);
  }

  async getAllClasses() {
    return await this.classRepository.findAll();
  }

  async getClassesByProfesor(id_profesor) {
    return await this.classRepository.findByProfesorId(id_profesor);
  }
}
module.exports = ClassUseCase;
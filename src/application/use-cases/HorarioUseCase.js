const Horario = require('../../domain/entities/Horario');

class HorarioUseCase {
  constructor(horarioRepository) {
    this.horarioRepository = horarioRepository;
  }

  async createHorario(id_clase, dia_semana, hora_inicio, hora_fin, salon, usuarioAutenticado) {
    if (usuarioAutenticado.rol !== 'profesor') {
      throw new Error('Solo los profesores tienen permiso para asignar horarios');
    }
    const nuevoHorario = new Horario(null, id_clase, dia_semana, hora_inicio, hora_fin, salon);
    return await this.horarioRepository.save(nuevoHorario);
  }

  async getHorariosByClase(id_clase) {
    return await this.horarioRepository.findByClaseId(id_clase);
  }
}

module.exports = HorarioUseCase;
class HorarioController {
  constructor(horarioUseCase) {
    this.horarioUseCase = horarioUseCase;
  }

  async create(req, res) {
    try {
      const { id_clase, dia_semana, hora_inicio, hora_fin, salon } = req.body;
      const usuarioAutenticado = req.user; 
      
      const nuevoHorario = await this.horarioUseCase.createHorario(id_clase, dia_semana, hora_inicio, hora_fin, salon, usuarioAutenticado);
      res.status(201).json({ message: 'Horario creado exitosamente', horario: nuevoHorario });
    } catch (error) {
      res.status(403).json({ error: error.message });
    }
  }

  async getByClase(req, res) {
    try {
      const { id_clase } = req.params;
      const horarios = await this.horarioUseCase.getHorariosByClase(id_clase);
      res.status(200).json(horarios);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener los horarios' });
    }
  }
}
module.exports = HorarioController;
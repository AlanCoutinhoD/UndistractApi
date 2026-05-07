class Horario {
  constructor(id_horario, id_clase, dia_semana, hora_inicio, hora_fin, salon) {
    this.id_horario = id_horario;
    this.id_clase = id_clase;
    this.dia_semana = dia_semana;
    this.hora_inicio = hora_inicio;
    this.hora_fin = hora_fin;
    this.salon = salon;
  }
}

module.exports = Horario;
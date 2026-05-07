const Horario = require('../../domain/entities/Horario');
const pool = require('../database/mysql');

class HorarioRepository {
  async save(horario) {
    const [result] = await pool.query(
      'INSERT INTO horarios (id_clase, dia_semana, hora_inicio, hora_fin, salon) VALUES (?, ?, ?, ?, ?)',
      [horario.id_clase, horario.dia_semana, horario.hora_inicio, horario.hora_fin, horario.salon]
    );
    horario.id_horario = result.insertId;
    return horario;
  }

  async findByClaseId(id_clase) {
    const [rows] = await pool.query('SELECT * FROM horarios WHERE id_clase = ?', [id_clase]);
    return rows.map(row => new Horario(row.id_horario, row.id_clase, row.dia_semana, row.hora_inicio, row.hora_fin, row.salon));
  }
}

module.exports = HorarioRepository;
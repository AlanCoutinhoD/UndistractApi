const Sesion = require('../../domain/entities/Sesion');
const pool = require('../database/mysql');

class SesionRepository {
  async save(sesion) {
    const [result] = await pool.query(
      'INSERT INTO sesiones (id_clase, codigo_qr, fecha_inicio, fecha_fin, estado) VALUES (?, ?, ?, ?, ?)',
      [sesion.id_clase, sesion.codigo_qr, sesion.fecha_inicio, sesion.fecha_fin, sesion.estado]
    );
    sesion.id_sesion = result.insertId;
    return sesion;
  }

  async findByCodigoQr(codigo_qr) {
    const [rows] = await pool.query('SELECT * FROM sesiones WHERE codigo_qr = ?', [codigo_qr]);
    if (rows.length === 0) return null;
    const row = rows[0];
    return new Sesion(row.id_sesion, row.id_clase, row.codigo_qr, row.fecha_inicio, row.fecha_fin, row.estado);
  }
}
module.exports = SesionRepository;
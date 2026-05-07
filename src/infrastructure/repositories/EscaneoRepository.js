const Escaneo = require('../../domain/entities/Escaneo');
const pool = require('../database/mysql');

class EscaneoRepository {
  async save(escaneo) {
    const [result] = await pool.query(
      'INSERT INTO escaneos (id_sesion, id_alumno, hora_escaneo, estado) VALUES (?, ?, ?, ?)',
      [escaneo.id_sesion, escaneo.id_alumno, escaneo.hora_escaneo, escaneo.estado]
    );
    escaneo.id_escaneo = result.insertId;
    return escaneo;
  }
}

module.exports = EscaneoRepository;
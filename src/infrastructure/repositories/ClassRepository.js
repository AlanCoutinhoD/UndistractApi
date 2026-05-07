const Clase = require('../../domain/entities/Clase');
const pool = require('../database/mysql');

class ClassRepository {
  async save(clase) {
    const [result] = await pool.query(
      'INSERT INTO clases (nombre_materia, grupo, id_profesor, estado) VALUES (?, ?, ?, ?)',
      [clase.nombre_materia, clase.grupo, clase.id_profesor, clase.estado]
    );
    clase.id_clase = result.insertId;
    return clase;
  }

  async findAll() {
    const [rows] = await pool.query('SELECT * FROM clases');
    return rows.map(row => new Clase(row.id_clase, row.nombre_materia, row.grupo, row.id_profesor, row.estado));
  }

  async findByProfesorId(id_profesor) {
    const [rows] = await pool.query('SELECT * FROM clases WHERE id_profesor = ?', [id_profesor]);
    return rows.map(row => new Clase(row.id_clase, row.nombre_materia, row.grupo, row.id_profesor, row.estado));
  }
}

module.exports = ClassRepository;
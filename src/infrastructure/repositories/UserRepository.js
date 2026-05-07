const User = require('../../domain/entities/User');
const pool = require('../database/mysql'); // Conexión a la BD

class UserRepository {
  async findByEmail(correo) {
    const [rows] = await pool.query('SELECT * FROM usuarios WHERE correo = ?', [correo]);
    if (rows.length === 0) return null;
    
    const row = rows[0];
    return new User(row.id_usuario, row.nombre, row.correo, row.contrasena, row.rol, row.estado);
  }

  async save(user) {
    const [result] = await pool.query(
      'INSERT INTO usuarios (nombre, correo, contrasena, rol, estado) VALUES (?, ?, ?, ?, ?)',
      [user.nombre, user.correo, user.contrasena, user.rol, user.estado]
    );
    
    // Retornamos el usuario con el ID autogenerado
    user.id_usuario = result.insertId;
    return user;
  }
}

module.exports = UserRepository;
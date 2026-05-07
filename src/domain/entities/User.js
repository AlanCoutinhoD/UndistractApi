class User {
  constructor(id_usuario, nombre, correo, contrasena, rol, estado) {
    this.id_usuario = id_usuario;
    this.nombre = nombre;
    this.correo = correo;
    this.contrasena = contrasena;
    this.rol = rol;
    this.estado = estado;
  }
}

module.exports = User;
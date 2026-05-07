class Escaneo {
  constructor(id_escaneo, id_sesion, id_alumno, hora_escaneo, estado) {
    this.id_escaneo = id_escaneo;
    this.id_sesion = id_sesion;
    this.id_alumno = id_alumno;
    this.hora_escaneo = hora_escaneo;
    this.estado = estado;
  }
}

module.exports = Escaneo;
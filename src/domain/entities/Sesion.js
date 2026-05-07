class Sesion {
  constructor(id_sesion, id_clase, codigo_qr, fecha_inicio, fecha_fin, estado) {
    this.id_sesion = id_sesion;
    this.id_clase = id_clase;
    this.codigo_qr = codigo_qr;
    this.fecha_inicio = fecha_inicio;
    this.fecha_fin = fecha_fin;
    this.estado = estado;
  }
}

module.exports = Sesion;
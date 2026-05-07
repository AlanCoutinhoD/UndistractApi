const Sesion = require('../../domain/entities/Sesion');
const crypto = require('crypto'); // Para generar un código QR único (UUID)

class SesionUseCase {
  constructor(sesionRepository) {
    this.sesionRepository = sesionRepository;
  }

  async createSesion(id_clase, duracion_minutos = 60, usuarioAutenticado) {
    if (usuarioAutenticado.rol !== 'profesor') {
      throw new Error('Solo los profesores pueden iniciar una sesión');
    }

    const codigo_qr = crypto.randomUUID(); // Genera un texto único como "1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed"
    const fecha_inicio = new Date();
    // Le sumamos los minutos definidos para obtener la fecha de fin estimada
    const fecha_fin = new Date(fecha_inicio.getTime() + duracion_minutos * 60000); 

    const sesion = new Sesion(null, id_clase, codigo_qr, fecha_inicio, fecha_fin, 'activa');
    return await this.sesionRepository.save(sesion);
  }
}

module.exports = SesionUseCase;
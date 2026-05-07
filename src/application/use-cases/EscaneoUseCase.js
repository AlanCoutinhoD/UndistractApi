const Escaneo = require('../../domain/entities/Escaneo');

class EscaneoUseCase {
  constructor(escaneoRepository, sesionRepository) {
    this.escaneoRepository = escaneoRepository;
    this.sesionRepository = sesionRepository;
  }

  async registrarEscaneo(codigo_qr, usuarioAutenticado) {
    if (usuarioAutenticado.rol !== 'alumno') {
      throw new Error('Solo los alumnos pueden registrar asistencia');
    }

    const sesion = await this.sesionRepository.findByCodigoQr(codigo_qr);
    if (!sesion) throw new Error('Código QR inválido o sesión no encontrada');

    const hora_escaneo = new Date();
    let estadoEscaneo = 'valido';

    if (sesion.estado === 'finalizada' || hora_escaneo > new Date(sesion.fecha_fin)) {
      estadoEscaneo = 'fuera_tiempo';
    }

    const escaneo = new Escaneo(null, sesion.id_sesion, usuarioAutenticado.id_usuario, hora_escaneo, estadoEscaneo);
    return await this.escaneoRepository.save(escaneo);
  }
}
module.exports = EscaneoUseCase;
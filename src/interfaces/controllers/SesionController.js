const QRCode = require('qrcode');

class SesionController {
  constructor(sesionUseCase) {
    this.sesionUseCase = sesionUseCase;
  }

  async create(req, res) {
    try {
      const { id_clase, duracion_minutos } = req.body;
      const usuarioAutenticado = req.user;
      
      const sesion = await this.sesionUseCase.createSesion(id_clase, duracion_minutos, usuarioAutenticado);
      
      // Generamos la imagen del QR en formato Base64 a partir del código único
      const qrImage = await QRCode.toDataURL(sesion.codigo_qr);
      
      res.status(201).json({ message: 'Sesión iniciada exitosamente', sesion, qrImage });
    } catch (error) {
      res.status(403).json({ error: error.message });
    }
  }
}
module.exports = SesionController;
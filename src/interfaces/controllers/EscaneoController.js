class EscaneoController {
  constructor(escaneoUseCase) {
    this.escaneoUseCase = escaneoUseCase;
  }

  async registrar(req, res) {
    try {
      const { codigo_qr } = req.body;
      const usuarioAutenticado = req.user;
      const escaneo = await this.escaneoUseCase.registrarEscaneo(codigo_qr, usuarioAutenticado);
      res.status(201).json({ message: 'Escaneo registrado con éxito', escaneo });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}
module.exports = EscaneoController;
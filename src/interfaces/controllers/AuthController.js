class AuthController {
  constructor(authUseCase) {
    this.authUseCase = authUseCase;
  }

  async register(req, res) {
    try {
      const { nombre, correo, contrasena, rol } = req.body;
      const user = await this.authUseCase.register(nombre, correo, contrasena, rol);
      res.status(201).json({ message: 'Usuario registrado exitosamente', user });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async login(req, res) {
    try {
      const { correo, contrasena } = req.body;
      
      if (!correo || !contrasena) {
        return res.status(400).json({ error: 'El correo y la contrasena son obligatorios' });
      }

      const result = await this.authUseCase.login(correo, contrasena);
      res.status(200).json(result);
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  }
}

module.exports = AuthController;
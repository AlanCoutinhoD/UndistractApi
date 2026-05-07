const User = require('../../domain/entities/User');

class AuthUseCase {
  constructor(userRepository, authService) {
    this.userRepository = userRepository;
    this.authService = authService;
  }

  async register(nombre, correo, contrasena, rol) {
    const existingUser = await this.userRepository.findByEmail(correo);
    if (existingUser) {
      throw new Error('El correo ya está en uso');
    }

    const passwordHash = await this.authService.hashPassword(contrasena);
    const newUser = new User(null, nombre, correo, passwordHash, rol, true);
    
    await this.userRepository.save(newUser);
    return { id_usuario: newUser.id_usuario, nombre: newUser.nombre, correo: newUser.correo, rol: newUser.rol };
  }

  async login(correo, contrasena) {
    const user = await this.userRepository.findByEmail(correo);
    if (!user) throw new Error('Credenciales inválidas');

    if (!user.estado) throw new Error('Usuario inactivo');

    const isMatch = await this.authService.comparePassword(contrasena, user.contrasena);
    if (!isMatch) throw new Error('Credenciales inválidas');

    // Generamos el JWT si la contraseña es correcta
    const token = this.authService.generateToken({ id_usuario: user.id_usuario, nombre: user.nombre, rol: user.rol });
    return { 
      token, 
      usuario: {
        id_usuario: user.id_usuario,
        nombre: user.nombre,
        correo: user.correo,
        rol: user.rol
      }
    };
  }
}

module.exports = AuthUseCase;
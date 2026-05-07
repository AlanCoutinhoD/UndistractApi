const AuthService = require('./AuthService');

const authService = new AuthService('your-secret-key'); // In production, use env

module.exports = authService;
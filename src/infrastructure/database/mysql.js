const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Probamos la conexión al iniciar el servidor
pool.getConnection()
  .then(() => console.log('✅ Conectado a la base de datos MySQL'))
  .catch((err) => console.error('❌ Error al conectar a MySQL:', err.message));

module.exports = pool;
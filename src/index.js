require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const authRoutes = require('./interfaces/routes/authRoutes');
const classRoutes = require('./interfaces/routes/classRoutes');
const horarioRoutes = require('./interfaces/routes/horarioRoutes');
const sesionRoutes = require('./interfaces/routes/sesionRoutes');
const escaneoRoutes = require('./interfaces/routes/escaneoRoutes');

const app = express();
const PORT = process.env.PORT || 3002;
const HOST = '0.0.0.0';
app.use(cors());
app.use(bodyParser.json());

// Conectar las rutas
app.use('/api/auth', authRoutes);
app.use('/api/clases', classRoutes);
app.use('/api/horarios', horarioRoutes);
app.use('/api/sesiones', sesionRoutes);
app.use('/api/escaneos', escaneoRoutes);

app.listen(PORT, HOST,() => {
  console.log(`Servidor ejecutándose en el puerto http://${HOST}:${PORT}`);
});
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { initDB } = require('./db/database');

const authRoutes = require('./routes/auth');
const baresRoutes = require('./routes/bares');
const menuRoutes = require('./routes/menu');
const uploadRoutes = require('./routes/upload');

initDB();

const app = express();

app.use(cors());
app.use(express.json());

// Servir las imágenes subidas como archivos estáticos
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.get('/', (req, res) => {
  res.json({ mensaje: 'API Menú Bares - Santiago del Estero funcionando 🍻' });
});

app.use('/auth', authRoutes);
app.use('/bares', baresRoutes);
app.use('/upload', uploadRoutes);
app.use('/', menuRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Error interno del servidor' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

module.exports = app;
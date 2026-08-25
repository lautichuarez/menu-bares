const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { verificarToken, requiereRol } = require('../middleware/auth');

// POST /upload -> sube una imagen (logo o foto de ítem), requiere ser dueño logueado
router.post('/', verificarToken, requiereRol('dueño'), upload.single('imagen'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No se recibió ninguna imagen' });
  }
  const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  res.json({ url });
});

module.exports = router;
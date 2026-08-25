const express = require('express');
const router = express.Router();
const barController = require('../controllers/barController');
const menuController = require('../controllers/menuController');
const { verificarToken, requiereRol } = require('../middleware/auth');

// Públicas
router.get('/', barController.listar);
router.get('/mi-bar', verificarToken, requiereRol('dueño'), barController.miBar); // SIEMPRE antes de /:id
router.get('/:id', barController.obtener);
router.get('/:id/menu', barController.obtenerMenu);

// Protegidas (solo dueños)
router.post('/', verificarToken, requiereRol('dueño'), barController.crear);
router.put('/:id', verificarToken, requiereRol('dueño'), barController.actualizar);

// Categorías anidadas bajo un bar
router.post('/:barId/categorias', verificarToken, requiereRol('dueño'), menuController.crearCategoria);

module.exports = router;
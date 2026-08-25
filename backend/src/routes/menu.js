const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const { verificarToken, requiereRol } = require('../middleware/auth');

router.put('/categorias/:id', verificarToken, requiereRol('dueño'), menuController.actualizarCategoria);
router.delete('/categorias/:id', verificarToken, requiereRol('dueño'), menuController.eliminarCategoria);

router.post('/categorias/:categoriaId/items', verificarToken, requiereRol('dueño'), menuController.crearItem);
router.put('/items/:id', verificarToken, requiereRol('dueño'), menuController.actualizarItem);
router.delete('/items/:id', verificarToken, requiereRol('dueño'), menuController.eliminarItem);

module.exports = router;
const barModel = require('../models/barModel');
const categoriaModel = require('../models/categoriaModel');
const itemModel = require('../models/itemModel');

// GET /bares -> listado público
function listar(req, res) {
  const bares = barModel.listarBares();
  res.json(bares);
}

// GET /bares/:id -> detalle de un bar
function obtener(req, res) {
  const bar = barModel.obtenerBarPorId(req.params.id);
  if (!bar) return res.status(404).json({ error: 'Bar no encontrado' });
  res.json(bar);
}

// GET /bares/:id/menu -> carta completa (categorías + items), público
function obtenerMenu(req, res) {
  const bar = barModel.obtenerBarPorId(req.params.id);
  if (!bar) return res.status(404).json({ error: 'Bar no encontrado' });

  const categorias = categoriaModel.listarCategoriasPorBar(bar.id);
  const menu = categorias.map((cat) => ({
    ...cat,
    items: itemModel.listarItemsPorCategoria(cat.id),
  }));

  res.json({ bar, menu });
}

// POST /bares -> crear bar (requiere auth, rol dueño)
function crear(req, res) {
  const { nombre, direccion, descripcion, telefono, logo_url, color_primario, color_secundario, color_fondo } = req.body;

  if (!nombre) {
    return res.status(400).json({ error: 'El nombre del bar es requerido' });
  }

  const existente = barModel.obtenerBarPorUsuario(req.usuario.id);
  if (existente) {
    return res.status(409).json({ error: 'Ya tenés un bar registrado', bar: existente });
  }

  const id = barModel.crearBar({
    usuario_id: req.usuario.id,
    nombre,
    direccion,
    descripcion,
    telefono,
    logo_url,
    color_primario,
    color_secundario,
    color_fondo,
  });

  res.status(201).json(barModel.obtenerBarPorId(id));
}

// PUT /bares/:id -> actualizar bar (requiere auth, ser el dueño)
function actualizar(req, res) {
  const bar = barModel.obtenerBarPorId(req.params.id);
  if (!bar) return res.status(404).json({ error: 'Bar no encontrado' });
  if (bar.usuario_id !== req.usuario.id) {
    return res.status(403).json({ error: 'No sos el dueño de este bar' });
  }

  const { nombre, direccion, descripcion, telefono, logo_url, color_primario, color_secundario, color_fondo } = req.body;
  barModel.actualizarBar(bar.id, {
    nombre: nombre ?? bar.nombre,
    direccion: direccion ?? bar.direccion,
    descripcion: descripcion ?? bar.descripcion,
    telefono: telefono ?? bar.telefono,
    logo_url: logo_url ?? bar.logo_url,
    color_primario: color_primario ?? bar.color_primario,
    color_secundario: color_secundario ?? bar.color_secundario,
    color_fondo: color_fondo ?? bar.color_fondo,
  });

  res.json(barModel.obtenerBarPorId(bar.id));
}

// GET /mi-bar -> obtener el bar del usuario logueado
function miBar(req, res) {
  const bar = barModel.obtenerBarPorUsuario(req.usuario.id);
  if (!bar) return res.status(404).json({ error: 'No tenés un bar registrado todavía' });
  res.json(bar);
}

module.exports = { listar, obtener, obtenerMenu, crear, actualizar, miBar };
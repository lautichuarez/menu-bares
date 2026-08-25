const barModel = require('../models/barModel');
const categoriaModel = require('../models/categoriaModel');
const itemModel = require('../models/itemModel');

function verificarPropiedadBar(bar_id, usuario_id) {
  const bar = barModel.obtenerBarPorId(bar_id);
  if (!bar) return { error: 404, msg: 'Bar no encontrado' };
  if (bar.usuario_id !== usuario_id) return { error: 403, msg: 'No sos el dueño de este bar' };
  return { bar };
}

// ---- CATEGORÍAS ----

function crearCategoria(req, res) {
  const { barId } = req.params;
  const check = verificarPropiedadBar(barId, req.usuario.id);
  if (check.error) return res.status(check.error).json({ error: check.msg });

  const { nombre, orden } = req.body;
  if (!nombre) return res.status(400).json({ error: 'El nombre de la categoría es requerido' });

  const id = categoriaModel.crearCategoria({ bar_id: barId, nombre, orden });
  res.status(201).json(categoriaModel.obtenerCategoriaPorId(id));
}

function actualizarCategoria(req, res) {
  const categoria = categoriaModel.obtenerCategoriaPorId(req.params.id);
  if (!categoria) return res.status(404).json({ error: 'Categoría no encontrada' });

  const check = verificarPropiedadBar(categoria.bar_id, req.usuario.id);
  if (check.error) return res.status(check.error).json({ error: check.msg });

  const { nombre, orden } = req.body;
  categoriaModel.actualizarCategoria(categoria.id, {
    nombre: nombre ?? categoria.nombre,
    orden: orden ?? categoria.orden,
  });

  res.json(categoriaModel.obtenerCategoriaPorId(categoria.id));
}

function eliminarCategoria(req, res) {
  const categoria = categoriaModel.obtenerCategoriaPorId(req.params.id);
  if (!categoria) return res.status(404).json({ error: 'Categoría no encontrada' });

  const check = verificarPropiedadBar(categoria.bar_id, req.usuario.id);
  if (check.error) return res.status(check.error).json({ error: check.msg });

  categoriaModel.eliminarCategoria(categoria.id);
  res.status(204).send();
}

// ---- ITEMS ----

function crearItem(req, res) {
  const { categoriaId } = req.params;
  const categoria = categoriaModel.obtenerCategoriaPorId(categoriaId);
  if (!categoria) return res.status(404).json({ error: 'Categoría no encontrada' });

  const check = verificarPropiedadBar(categoria.bar_id, req.usuario.id);
  if (check.error) return res.status(check.error).json({ error: check.msg });

  const { nombre, descripcion, precio, disponible, foto_url, orden } = req.body;
  if (!nombre || precio === undefined) {
    return res.status(400).json({ error: 'nombre y precio son requeridos' });
  }

  const id = itemModel.crearItem({
    categoria_id: categoriaId,
    nombre,
    descripcion,
    precio,
    disponible,
    foto_url,
    orden,
  });

  res.status(201).json(itemModel.obtenerItemPorId(id));
}

function actualizarItem(req, res) {
  const item = itemModel.obtenerItemPorId(req.params.id);
  if (!item) return res.status(404).json({ error: 'Item no encontrado' });

  const categoria = categoriaModel.obtenerCategoriaPorId(item.categoria_id);
  const check = verificarPropiedadBar(categoria.bar_id, req.usuario.id);
  if (check.error) return res.status(check.error).json({ error: check.msg });

  const { nombre, descripcion, precio, disponible, foto_url, orden } = req.body;
  itemModel.actualizarItem(item.id, {
    nombre: nombre ?? item.nombre,
    descripcion: descripcion ?? item.descripcion,
    precio: precio ?? item.precio,
    disponible: disponible === undefined ? item.disponible : disponible,
    foto_url: foto_url ?? item.foto_url,
    orden: orden ?? item.orden,
  });

  res.json(itemModel.obtenerItemPorId(item.id));
}

function eliminarItem(req, res) {
  const item = itemModel.obtenerItemPorId(req.params.id);
  if (!item) return res.status(404).json({ error: 'Item no encontrado' });

  const categoria = categoriaModel.obtenerCategoriaPorId(item.categoria_id);
  const check = verificarPropiedadBar(categoria.bar_id, req.usuario.id);
  if (check.error) return res.status(check.error).json({ error: check.msg });

  itemModel.eliminarItem(item.id);
  res.status(204).send();
}

module.exports = {
  crearCategoria,
  actualizarCategoria,
  eliminarCategoria,
  crearItem,
  actualizarItem,
  eliminarItem,
};
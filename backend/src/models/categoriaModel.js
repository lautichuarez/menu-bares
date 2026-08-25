const { db } = require('../db/database');

function crearCategoria({ bar_id, nombre, orden }) {
  const stmt = db.prepare(`
    INSERT INTO categorias (bar_id, nombre, orden)
    VALUES (?, ?, ?)
  `);
  const info = stmt.run(bar_id, nombre, orden || 0);
  return info.lastInsertRowid;
}

function listarCategoriasPorBar(bar_id) {
  return db.prepare('SELECT * FROM categorias WHERE bar_id = ? ORDER BY orden ASC, id ASC').all(bar_id);
}

function obtenerCategoriaPorId(id) {
  return db.prepare('SELECT * FROM categorias WHERE id = ?').get(id);
}

function actualizarCategoria(id, { nombre, orden }) {
  db.prepare('UPDATE categorias SET nombre = ?, orden = ? WHERE id = ?').run(nombre, orden, id);
}

function eliminarCategoria(id) {
  db.prepare('DELETE FROM categorias WHERE id = ?').run(id);
}

module.exports = {
  crearCategoria,
  listarCategoriasPorBar,
  obtenerCategoriaPorId,
  actualizarCategoria,
  eliminarCategoria,
};
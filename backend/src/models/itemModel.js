const { db } = require('../db/database');

function crearItem({ categoria_id, nombre, descripcion, precio, disponible, foto_url, orden }) {
  const stmt = db.prepare(`
    INSERT INTO items (categoria_id, nombre, descripcion, precio, disponible, foto_url, orden)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  const info = stmt.run(
    categoria_id,
    nombre,
    descripcion || null,
    precio,
    disponible === undefined ? 1 : disponible,
    foto_url || null,
    orden || 0
  );
  return info.lastInsertRowid;
}

function listarItemsPorCategoria(categoria_id) {
  return db.prepare('SELECT * FROM items WHERE categoria_id = ? ORDER BY orden ASC, id ASC').all(categoria_id);
}

function obtenerItemPorId(id) {
  return db.prepare('SELECT * FROM items WHERE id = ?').get(id);
}

function actualizarItem(id, { nombre, descripcion, precio, disponible, foto_url, orden }) {
  db.prepare(`
    UPDATE items SET nombre = ?, descripcion = ?, precio = ?, disponible = ?, foto_url = ?, orden = ?
    WHERE id = ?
  `).run(nombre, descripcion, precio, disponible, foto_url, orden, id);
}

function eliminarItem(id) {
  db.prepare('DELETE FROM items WHERE id = ?').run(id);
}

module.exports = {
  crearItem,
  listarItemsPorCategoria,
  obtenerItemPorId,
  actualizarItem,
  eliminarItem,
};
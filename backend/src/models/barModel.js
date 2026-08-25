const { db } = require('../db/database');

function crearBar({ usuario_id, nombre, direccion, descripcion, telefono, logo_url, color_primario, color_secundario, color_fondo }) {
  const stmt = db.prepare(`
    INSERT INTO bares (usuario_id, nombre, direccion, descripcion, telefono, logo_url, color_primario, color_secundario, color_fondo)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const info = stmt.run(
    usuario_id,
    nombre,
    direccion || null,
    descripcion || null,
    telefono || null,
    logo_url || null,
    color_primario || '#3a2618',
    color_secundario || '#f2c94c',
    color_fondo || '#f7f5f2'
  );
  return info.lastInsertRowid;
}

function listarBares() {
  return db.prepare('SELECT * FROM bares ORDER BY nombre ASC').all();
}

function obtenerBarPorId(id) {
  return db.prepare('SELECT * FROM bares WHERE id = ?').get(id);
}

function obtenerBarPorUsuario(usuario_id) {
  return db.prepare('SELECT * FROM bares WHERE usuario_id = ?').get(usuario_id);
}

function actualizarBar(id, { nombre, direccion, descripcion, telefono, logo_url, color_primario, color_secundario, color_fondo }) {
  const stmt = db.prepare(`
    UPDATE bares SET nombre = ?, direccion = ?, descripcion = ?, telefono = ?,
      logo_url = ?, color_primario = ?, color_secundario = ?, color_fondo = ?
    WHERE id = ?
  `);
  stmt.run(nombre, direccion, descripcion, telefono, logo_url, color_primario, color_secundario, color_fondo, id);
}

module.exports = {
  crearBar,
  listarBares,
  obtenerBarPorId,
  obtenerBarPorUsuario,
  actualizarBar,
};
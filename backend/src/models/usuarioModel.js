const { db } = require('../db/database');

function crearUsuario({ nombre, email, password_hash, rol }) {
  const stmt = db.prepare(`
    INSERT INTO usuarios (nombre, email, password_hash, rol)
    VALUES (?, ?, ?, ?)
  `);
  const info = stmt.run(nombre, email, password_hash, rol);
  return info.lastInsertRowid;
}

function buscarPorEmail(email) {
  return db.prepare('SELECT * FROM usuarios WHERE email = ?').get(email);
}

function buscarPorId(id) {
  return db.prepare('SELECT id, nombre, email, rol FROM usuarios WHERE id = ?').get(id);
}

module.exports = { crearUsuario, buscarPorEmail, buscarPorId };
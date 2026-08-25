const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'menubares.sqlite');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

function initDB() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      rol TEXT NOT NULL CHECK (rol IN ('dueño', 'cliente')) DEFAULT 'cliente',
      creado_en TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS bares (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER NOT NULL,
      nombre TEXT NOT NULL,
      direccion TEXT,
      descripcion TEXT,
      telefono TEXT,
      logo_url TEXT,
      color_primario TEXT DEFAULT '#3a2618',
      color_secundario TEXT DEFAULT '#f2c94c',
      color_fondo TEXT DEFAULT '#f7f5f2',
      creado_en TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS categorias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      bar_id INTEGER NOT NULL,
      nombre TEXT NOT NULL,
      orden INTEGER DEFAULT 0,
      FOREIGN KEY (bar_id) REFERENCES bares(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      categoria_id INTEGER NOT NULL,
      nombre TEXT NOT NULL,
      descripcion TEXT,
      precio REAL NOT NULL,
      disponible INTEGER DEFAULT 1,
      foto_url TEXT,
      orden INTEGER DEFAULT 0,
      FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE CASCADE
    );
  `);

  console.log('Base de datos inicializada correctamente.');
}

module.exports = { db, initDB };
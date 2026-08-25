const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { crearUsuario, buscarPorEmail } = require('../models/usuarioModel');
const { JWT_SECRET } = require('../middleware/auth');

async function registrar(req, res) {
  try {
    const { nombre, email, password, rol } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ error: 'Faltan campos requeridos: nombre, email, password' });
    }

    if (rol && !['dueño', 'cliente'].includes(rol)) {
      return res.status(400).json({ error: "El rol debe ser 'dueño' o 'cliente'" });
    }

    const existente = buscarPorEmail(email);
    if (existente) {
      return res.status(409).json({ error: 'Ya existe una cuenta con ese email' });
    }

    const password_hash = await bcrypt.hash(password, 10);
    const rolFinal = rol || 'cliente';
    const id = crearUsuario({ nombre, email, password_hash, rol: rolFinal });

    const token = jwt.sign({ id, email, rol: rolFinal }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      usuario: { id, nombre, email, rol: rolFinal },
      token,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al registrar usuario' });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Faltan email o password' });
    }

    const usuario = buscarPorEmail(email);
    if (!usuario) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const passwordValido = await bcrypt.compare(password, usuario.password_hash);
    if (!passwordValido) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, rol: usuario.rol },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol },
      token,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
}

module.exports = { registrar, login };
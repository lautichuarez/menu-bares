const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || '25062007';

function verificarToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // "Bearer <token>"

  if (!token) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido o expirado' });
    }
    req.usuario = decoded; // { id, email, rol }
    next();
  });
}

function requiereRol(rol) {
  return (req, res, next) => {
    if (req.usuario.rol !== rol) {
      return res.status(403).json({ error: `Requiere rol: ${rol}` });
    }
    next();
  };
}

module.exports = { verificarToken, requiereRol, JWT_SECRET };
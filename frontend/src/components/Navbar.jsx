import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const [abierto, setAbierto] = useState(false);

  function handleLogout() {
    logout();
    setAbierto(false);
    navigate('/');
  }

  function cerrarMenu() {
    setAbierto(false);
  }

  return (
    <nav className="navbar">
      <div className="navbar-top">
        <Link to="/" className="navbar-brand" onClick={cerrarMenu}>🍻 Menú Bares SdE</Link>
        <button className="hamburguesa" onClick={() => setAbierto(!abierto)} aria-label="Abrir menú">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div className={`navbar-links ${abierto ? 'abierto' : ''}`}>
        <Link to="/acerca" onClick={cerrarMenu}>Acerca de</Link>
        {!usuario && (
          <>
            <Link to="/login" onClick={cerrarMenu}>Iniciar sesión</Link>
            <Link to="/register" onClick={cerrarMenu}>Registrarse</Link>
          </>
        )}
        {usuario && usuario.rol === 'dueño' && (
          <Link to="/panel" onClick={cerrarMenu}>Mi Panel</Link>
        )}
        {usuario && (
          <>
            <span className="navbar-user">Hola, {usuario.nombre}</span>
            <button onClick={handleLogout}>Salir</button>
          </>
        )}
      </div>
    </nav>
  );
}
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';

export default function Home() {
  const [bares, setBares] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get('/bares')
      .then((res) => setBares(res.data))
      .catch(() => setError('No se pudo cargar el listado de bares'))
      .finally(() => setCargando(false));
  }, []);

  const baresFiltrados = bares.filter((bar) => {
    const texto = busqueda.toLowerCase().trim();
    if (!texto) return true;
    return (
      bar.nombre.toLowerCase().includes(texto) ||
      (bar.direccion && bar.direccion.toLowerCase().includes(texto)) ||
      (bar.descripcion && bar.descripcion.toLowerCase().includes(texto))
    );
  });

  if (cargando) {
    return (
      <div className="home">
        <div className="skeleton-grid">
          {[1, 2, 3, 4].map((i) => <div key={i} className="skeleton-card" />)}
        </div>
      </div>
    );
  }

  if (error) return <p className="mensaje-centro error">{error}</p>;

  return (
    <div className="home">
      <div className="home-hero">
        <h1>Descubrí los bares de Santiago del Estero</h1>
        <p className="home-subtitulo">Sus cartas, siempre actualizadas.</p>
      </div>

      <div className="buscador">
        <span className="buscador-icono">🔍</span>
        <input
          type="text"
          placeholder="Buscar por nombre, dirección o descripción..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        {busqueda && (
          <button className="buscador-limpiar" onClick={() => setBusqueda('')}>✕</button>
        )}
      </div>

      {bares.length === 0 && (
        <div className="estado-vacio">
          <p className="estado-vacio-emoji">🍻</p>
          <p>Todavía no hay bares registrados.</p>
        </div>
      )}

      {bares.length > 0 && baresFiltrados.length === 0 && (
        <div className="estado-vacio">
          <p className="estado-vacio-emoji">🔎</p>
          <p>No encontramos bares que coincidan con "{busqueda}"</p>
        </div>
      )}

      <div className="bares-grid">
        {baresFiltrados.map((bar) => (
          <Link
            to={`/bar/${bar.id}`}
            key={bar.id}
            className="bar-card"
            style={{ borderTopColor: bar.color_primario || '#3a2618' }}
          >
            {bar.logo_url ? (
              <img src={bar.logo_url} alt={bar.nombre} className="logo-card" />
            ) : (
              <div className="logo-card logo-card-placeholder" style={{ background: bar.color_primario || '#3a2618' }}>
                {bar.nombre.charAt(0).toUpperCase()}
              </div>
            )}
            <h2>{bar.nombre}</h2>
            {bar.direccion && <p className="bar-direccion">📍 {bar.direccion}</p>}
            {bar.descripcion && <p className="bar-descripcion">{bar.descripcion}</p>}
            <span className="bar-card-cta">Ver carta →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
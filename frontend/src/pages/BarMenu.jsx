import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/api';

export default function BarMenu() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [categoriaActiva, setCategoriaActiva] = useState(null);
  const refsCategorias = useRef({});

  useEffect(() => {
    api.get(`/bares/${id}/menu`)
      .then((res) => {
        setData(res.data);
        if (res.data.menu.length > 0) setCategoriaActiva(res.data.menu[0].id);
      })
      .catch(() => setError('No se pudo cargar el menú de este bar'))
      .finally(() => setCargando(false));
  }, [id]);

  function irACategoria(catId) {
    setCategoriaActiva(catId);
    const el = refsCategorias.current[catId];
    if (el) {
      const yOffset = -110;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  if (cargando) return <p className="mensaje-centro">Cargando carta...</p>;
  if (error) return <p className="mensaje-centro error">{error}</p>;

  const { bar, menu } = data;
  const colorPrimario = bar.color_primario || '#3a2618';
  const colorSecundario = bar.color_secundario || '#f2c94c';
  const colorFondo = bar.color_fondo || '#f7f5f2';

  const linkWhatsapp = bar.telefono ? `https://wa.me/${bar.telefono.replace(/\D/g, '')}` : null;

  return (
    <div
      className="bar-menu-page"
      style={{ '--color-primario': colorPrimario, '--color-secundario': colorSecundario, backgroundColor: colorFondo }}
    >
      <div className="bar-menu-sticky" style={{ backgroundColor: colorPrimario }}>
        <div className="bar-menu-sticky-top">
          <Link to="/" className="volver-link">← Bares</Link>
          <div className="bar-menu-identidad">
            {bar.logo_url && <img src={bar.logo_url} alt={bar.nombre} className="logo-bar-sticky" />}
            <div>
              <h1>{bar.nombre}</h1>
              {bar.direccion && <p className="bar-direccion-sticky">📍 {bar.direccion}</p>}
            </div>
          </div>
        </div>

        {menu.length > 0 && (
          <div className="categorias-nav">
            {menu.map((cat) => (
              <button
                key={cat.id}
                className={`categoria-chip ${categoriaActiva === cat.id ? 'activa' : ''}`}
                style={categoriaActiva === cat.id ? { backgroundColor: colorSecundario, color: colorPrimario } : {}}
                onClick={() => irACategoria(cat.id)}
              >
                {cat.nombre}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="bar-menu-contenido container">
        {bar.descripcion && <p className="bar-descripcion">{bar.descripcion}</p>}
        {bar.telefono && (
          <p className="bar-direccion">
            📞 {bar.telefono}{' '}
            {linkWhatsapp && (
              <a href={linkWhatsapp} target="_blank" rel="noreferrer" style={{ color: colorPrimario }}>
                (WhatsApp)
              </a>
            )}
          </p>
        )}

        {menu.length === 0 && <p className="mensaje-centro">Este bar todavía no cargó su carta.</p>}

        {menu.map((categoria) => (
          <div
            key={categoria.id}
            className="categoria-bloque"
            ref={(el) => (refsCategorias.current[categoria.id] = el)}
          >
            <h2 style={{ borderColor: colorSecundario, color: colorPrimario }}>{categoria.nombre}</h2>
            <div className="items-lista">
              {categoria.items.map((item) => (
                <div key={item.id} className={`item-fila ${!item.disponible ? 'no-disponible' : ''}`}>
                  {item.foto_url && <img src={item.foto_url} alt={item.nombre} className="item-foto" />}
                  <div style={{ flex: 1 }}>
                    <p className="item-nombre">{item.nombre}</p>
                    {item.descripcion && <p className="item-descripcion">{item.descripcion}</p>}
                    {!item.disponible && <p className="item-agotado">No disponible</p>}
                  </div>
                  <p className="item-precio" style={{ color: colorPrimario }}>${item.precio}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
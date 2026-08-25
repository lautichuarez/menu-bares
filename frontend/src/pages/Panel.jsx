import { useEffect, useState } from 'react';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';
import CategoriaPanel from '../components/CategoriaPanel';

export default function Panel() {
  const { usuario } = useAuth();
  const [bar, setBar] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [subiendoLogo, setSubiendoLogo] = useState(false);

  const [nombre, setNombre] = useState('');
  const [direccion, setDireccion] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [telefono, setTelefono] = useState('');
  const [colorPrimario, setColorPrimario] = useState('#3a2618');
  const [colorSecundario, setColorSecundario] = useState('#f2c94c');
  const [colorFondo, setColorFondo] = useState('#f7f5f2');
  const [logoUrl, setLogoUrl] = useState('');
  const [editandoDatos, setEditandoDatos] = useState(false);

  const [nuevaCategoria, setNuevaCategoria] = useState('');

  useEffect(() => {
    cargarMiBar();
  }, []);

  async function cargarMiBar() {
    setCargando(true);
    try {
      const res = await api.get('/bares/mi-bar');
      cargarDatosEnForm(res.data);
      await cargarMenu(res.data.id);
    } catch (err) {
      if (err.response?.status === 404) {
        setBar(null);
      } else {
        setError('Error al cargar tu bar');
      }
    } finally {
      setCargando(false);
    }
  }

  function cargarDatosEnForm(barData) {
    setBar(barData);
    setNombre(barData.nombre || '');
    setDireccion(barData.direccion || '');
    setDescripcion(barData.descripcion || '');
    setTelefono(barData.telefono || '');
    setColorPrimario(barData.color_primario || '#3a2618');
    setColorSecundario(barData.color_secundario || '#f2c94c');
    setColorFondo(barData.color_fondo || '#f7f5f2');
    setLogoUrl(barData.logo_url || '');
  }

  async function cargarMenu(barId) {
    const res = await api.get(`/bares/${barId}/menu`);
    setCategorias(res.data.menu);
  }

  async function handleSubirLogo(e) {
    const archivo = e.target.files[0];
    if (!archivo) return;
    setSubiendoLogo(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('imagen', archivo);
      const res = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setLogoUrl(res.data.url);
    } catch (err) {
      setError('Error al subir el logo');
    } finally {
      setSubiendoLogo(false);
    }
  }

  async function handleCrearBar(e) {
    e.preventDefault();
    setError(null);
    try {
      const res = await api.post('/bares', {
        nombre, direccion, descripcion, telefono,
        logo_url: logoUrl, color_primario: colorPrimario, color_secundario: colorSecundario, color_fondo: colorFondo,
      });
      cargarDatosEnForm(res.data);
      setCategorias([]);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al crear el bar');
    }
  }

  async function handleGuardarDatos(e) {
    e.preventDefault();
    setError(null);
    try {
      const res = await api.put(`/bares/${bar.id}`, {
        nombre, direccion, descripcion, telefono,
        logo_url: logoUrl, color_primario: colorPrimario, color_secundario: colorSecundario, color_fondo: colorFondo,
      });
      cargarDatosEnForm(res.data);
      setEditandoDatos(false);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar los cambios');
    }
  }

  async function handleCrearCategoria(e) {
    e.preventDefault();
    if (!nuevaCategoria.trim()) return;
    try {
      await api.post(`/bares/${bar.id}/categorias`, { nombre: nuevaCategoria });
      setNuevaCategoria('');
      cargarMenu(bar.id);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al crear la categoría');
    }
  }

  if (usuario?.rol !== 'dueño') {
    return <p className="mensaje-centro">Esta sección es solo para dueños de bares.</p>;
  }

  if (cargando) return <p className="mensaje-centro">Cargando tu panel...</p>;

  if (!bar) {
    return (
      <div className="form-container">
        <h1>Creá tu bar</h1>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleCrearBar}>
          <input type="text" placeholder="Nombre del bar" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
          <input type="text" placeholder="Dirección" value={direccion} onChange={(e) => setDireccion(e.target.value)} />
          <input type="tel" placeholder="Teléfono / WhatsApp" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
          <textarea placeholder="Descripción breve" rows={3} value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />

          <label className="campo-label">Logo del bar</label>
          <input type="file" accept="image/*" onChange={handleSubirLogo} />
          {subiendoLogo && <p style={{ fontSize: '0.85rem' }}>Subiendo logo...</p>}
          {logoUrl && <img src={logoUrl} alt="Logo" className="logo-preview" />}

          <div className="colores-fila">
            <div>
              <label className="campo-label">Color principal</label>
              <input type="color" value={colorPrimario} onChange={(e) => setColorPrimario(e.target.value)} />
            </div>
            <div>
              <label className="campo-label">Color secundario</label>
              <input type="color" value={colorSecundario} onChange={(e) => setColorSecundario(e.target.value)} />
            </div>
            <div>
              <label className="campo-label">Color de fondo</label>
              <input type="color" value={colorFondo} onChange={(e) => setColorFondo(e.target.value)} />
            </div>
          </div>

          <button type="submit">Crear bar</button>
        </form>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="panel-header-bar" style={{ borderColor: bar.color_primario }}>
        {bar.logo_url && <img src={bar.logo_url} alt={bar.nombre} className="logo-bar" />}
        <div>
          <h1>{bar.nombre}</h1>
          {bar.direccion && <p className="bar-direccion">📍 {bar.direccion}</p>}
          {bar.telefono && <p className="bar-direccion">📞 {bar.telefono}</p>}
        </div>
        <button onClick={() => setEditandoDatos(!editandoDatos)} className="btn-editar-datos">
          {editandoDatos ? 'Cerrar' : 'Editar datos del bar'}
        </button>
      </div>

      {editandoDatos && (
        <div className="form-container" style={{ margin: '1rem 0' }}>
          {error && <p className="error">{error}</p>}
          <form onSubmit={handleGuardarDatos}>
            <input type="text" placeholder="Nombre del bar" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
            <input type="text" placeholder="Dirección" value={direccion} onChange={(e) => setDireccion(e.target.value)} />
            <input type="tel" placeholder="Teléfono / WhatsApp" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
            <textarea placeholder="Descripción breve" rows={3} value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />

            <label className="campo-label">Logo del bar</label>
            <input type="file" accept="image/*" onChange={handleSubirLogo} />
            {subiendoLogo && <p style={{ fontSize: '0.85rem' }}>Subiendo logo...</p>}
            {logoUrl && <img src={logoUrl} alt="Logo" className="logo-preview" />}

            <div className="colores-fila">
              <div>
                <label className="campo-label">Color principal</label>
                <input type="color" value={colorPrimario} onChange={(e) => setColorPrimario(e.target.value)} />
              </div>
              <div>
                <label className="campo-label">Color secundario</label>
                <input type="color" value={colorSecundario} onChange={(e) => setColorSecundario(e.target.value)} />
              </div>
              <div>
                <label className="campo-label">Color de fondo</label>
                <input type="color" value={colorFondo} onChange={(e) => setColorFondo(e.target.value)} />
              </div>
            </div>

            <button type="submit">Guardar cambios</button>
          </form>
        </div>
      )}

      <div className="panel-nueva-categoria">
        <form onSubmit={handleCrearCategoria} className="form-inline">
          <input
            type="text"
            placeholder="Nueva categoría (ej: Tragos, Picadas)"
            value={nuevaCategoria}
            onChange={(e) => setNuevaCategoria(e.target.value)}
          />
          <button type="submit">+ Agregar categoría</button>
        </form>
      </div>

      {categorias.length === 0 && (
        <p className="mensaje-centro">Todavía no creaste ninguna categoría.</p>
      )}

      {categorias.map((cat) => (
        <CategoriaPanel key={cat.id} categoria={cat} onCambio={() => cargarMenu(bar.id)} />
      ))}
    </div>
  );
}
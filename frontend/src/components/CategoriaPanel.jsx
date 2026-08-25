
import { useState } from 'react';
import api from '../api/api';

function ItemEditable({ item, onCambio }) {
  const [editando, setEditando] = useState(false);
  const [nombre, setNombre] = useState(item.nombre);
  const [descripcion, setDescripcion] = useState(item.descripcion || '');
  const [precio, setPrecio] = useState(item.precio);
  const [fotoUrl, setFotoUrl] = useState(item.foto_url || '');
  const [subiendoFoto, setSubiendoFoto] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubirFoto(e) {
    const archivo = e.target.files[0];
    if (!archivo) return;
    setSubiendoFoto(true);
    try {
      const formData = new FormData();
      formData.append('imagen', archivo);
      const res = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setFotoUrl(res.data.url);
    } catch (err) {
      setError('Error al subir la foto');
    } finally {
      setSubiendoFoto(false);
    }
  }

  async function handleGuardar() {
    try {
      await api.put(`/items/${item.id}`, {
        nombre, descripcion, precio: parseFloat(precio), foto_url: fotoUrl || null,
      });
      setEditando(false);
      onCambio();
    } catch (err) {
      setError('Error al guardar los cambios');
    }
  }

  async function handleToggleDisponible() {
    try {
      await api.put(`/items/${item.id}`, { disponible: item.disponible ? 0 : 1 });
      onCambio();
    } catch (err) {
      setError('Error al actualizar disponibilidad');
    }
  }

  async function handleBorrar() {
    if (!confirm('¿Borrar este ítem?')) return;
    try {
      await api.delete(`/items/${item.id}`);
      onCambio();
    } catch (err) {
      setError('Error al borrar el ítem');
    }
  }

  if (editando) {
    return (
      <div className="item-fila item-editando">
        {error && <p className="error">{error}</p>}
        <div className="item-form-edicion">
          <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre" />
          <input type="text" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} placeholder="Descripción" />
          <input type="number" step="0.01" value={precio} onChange={(e) => setPrecio(e.target.value)} placeholder="Precio" />
          <label className="btn-subir-foto">
            {subiendoFoto ? 'Subiendo...' : fotoUrl ? '✅ Foto lista' : '📷 Cambiar foto'}
            <input type="file" accept="image/*" onChange={handleSubirFoto} style={{ display: 'none' }} />
          </label>
          {fotoUrl && <img src={fotoUrl} alt="preview" className="item-foto" />}
          <div className="item-form-botones">
            <button onClick={handleGuardar}>Guardar</button>
            <button onClick={() => setEditando(false)} className="btn-cancelar">Cancelar</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`item-fila ${!item.disponible ? 'no-disponible' : ''}`}>
      {item.foto_url && <img src={item.foto_url} alt={item.nombre} className="item-foto" />}
      <div style={{ flex: 1 }}>
        <p className="item-nombre">{item.nombre}</p>
        {item.descripcion && <p className="item-descripcion">{item.descripcion}</p>}
      </div>
      <div className="item-acciones">
        <p className="item-precio">${item.precio}</p>
        <button className="btn-toggle" onClick={handleToggleDisponible}>
          {item.disponible ? '✅ Disponible' : '🚫 Agotado'}
        </button>
        <button className="btn-editar-item" onClick={() => setEditando(true)}>✏️</button>
        <button className="btn-borrar" onClick={handleBorrar}>🗑️</button>
      </div>
    </div>
  );
}

export default function CategoriaPanel({ categoria, onCambio }) {
  const [nombreItem, setNombreItem] = useState('');
  const [descripcionItem, setDescripcionItem] = useState('');
  const [precioItem, setPrecioItem] = useState('');
  const [fotoItem, setFotoItem] = useState('');
  const [subiendoFoto, setSubiendoFoto] = useState(false);
  const [error, setError] = useState(null);
  const [editandoNombre, setEditandoNombre] = useState(false);
  const [nombreCategoria, setNombreCategoria] = useState(categoria.nombre);

  async function handleSubirFoto(e) {
    const archivo = e.target.files[0];
    if (!archivo) return;
    setSubiendoFoto(true);
    try {
      const formData = new FormData();
      formData.append('imagen', archivo);
      const res = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setFotoItem(res.data.url);
    } catch (err) {
      setError('Error al subir la foto');
    } finally {
      setSubiendoFoto(false);
    }
  }

  async function handleAgregarItem(e) {
    e.preventDefault();
    if (!nombreItem.trim() || !precioItem) return;
    setError(null);
    try {
      await api.post(`/categorias/${categoria.id}/items`, {
        nombre: nombreItem,
        descripcion: descripcionItem,
        precio: parseFloat(precioItem),
        foto_url: fotoItem || null,
      });
      setNombreItem('');
      setDescripcionItem('');
      setPrecioItem('');
      setFotoItem('');
      onCambio();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al agregar el ítem');
    }
  }

  async function handleGuardarNombreCategoria() {
    if (!nombreCategoria.trim()) return;
    try {
      await api.put(`/categorias/${categoria.id}`, { nombre: nombreCategoria });
      setEditandoNombre(false);
      onCambio();
    } catch (err) {
      setError('Error al renombrar la categoría');
    }
  }

  async function handleBorrarCategoria() {
    if (!confirm(`¿Borrar la categoría "${categoria.nombre}" y todos sus ítems?`)) return;
    try {
      await api.delete(`/categorias/${categoria.id}`);
      onCambio();
    } catch (err) {
      setError('Error al borrar la categoría');
    }
  }

  return (
    <div className="categoria-panel">
      <div className="categoria-panel-header">
        {editandoNombre ? (
          <div className="form-inline">
            <input type="text" value={nombreCategoria} onChange={(e) => setNombreCategoria(e.target.value)} />
            <button onClick={handleGuardarNombreCategoria}>Guardar</button>
          </div>
        ) : (
          <h2 onClick={() => setEditandoNombre(true)} title="Click para renombrar">
            {categoria.nombre} ✏️
          </h2>
        )}
        <button className="btn-borrar" onClick={handleBorrarCategoria}>Borrar categoría</button>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="items-lista">
        {categoria.items.map((item) => (
          <ItemEditable key={item.id} item={item} onCambio={onCambio} />
        ))}
      </div>

      <form onSubmit={handleAgregarItem} className="form-item-nuevo">
        <input type="text" placeholder="Nombre del ítem" value={nombreItem} onChange={(e) => setNombreItem(e.target.value)} />
        <input type="text" placeholder="Descripción (opcional)" value={descripcionItem} onChange={(e) => setDescripcionItem(e.target.value)} />
        <input type="number" step="0.01" placeholder="Precio" value={precioItem} onChange={(e) => setPrecioItem(e.target.value)} />
        <label className="btn-subir-foto">
          {subiendoFoto ? 'Subiendo...' : fotoItem ? '✅ Foto lista' : '📷 Foto'}
          <input type="file" accept="image/*" onChange={handleSubirFoto} style={{ display: 'none' }} />
        </label>
        <button type="submit">+ Agregar ítem</button>
      </form>
    </div>
  );
}
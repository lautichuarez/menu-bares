import { Link } from 'react-router-dom';

export default function Acerca() {
  return (
    <div className="acerca">
      <section className="acerca-hero">
        <h1>Menú Bares SdE</h1>
        <p className="acerca-hero-sub">
          La forma más simple de mostrar tu carta, y de encontrar dónde tomar algo en Santiago del Estero.
        </p>
      </section>

      <section className="acerca-bloque">
        <h2>¿De qué se trata?</h2>
        <p>
          Menú Bares SdE es una plataforma pensada para bares y restaurantes de Santiago del Estero
          que quieren dejar de imprimir cartas y empezar a actualizar sus precios y productos
          en segundos, desde cualquier celular.
        </p>
        <p>
          Del otro lado, los clientes pueden entrar sin necesidad de crear una cuenta, ver qué
          bares están cerca, y consultar la carta actualizada de cada uno: precios, fotos,
          disponibilidad y contacto directo por WhatsApp.
        </p>

        <div className="acerca-features">
          <div className="acerca-feature">
            <span className="acerca-feature-icono">📱</span>
            <h3>100% desde el celular</h3>
            <p>Tanto para cargar la carta como para consultarla, no hace falta instalar nada.</p>
          </div>
          <div className="acerca-feature">
            <span className="acerca-feature-icono">🎨</span>
            <h3>Cada bar, su identidad</h3>
            <p>Logo, colores y fotos propias — la carta se ve como parte de tu marca, no una plantilla genérica.</p>
          </div>
          <div className="acerca-feature">
            <span className="acerca-feature-icono">⚡</span>
            <h3>Cambios al instante</h3>
            <p>¿Se acabó un plato? Marcalo como no disponible y listo, sin reimprimir nada.</p>
          </div>
        </div>
      </section>

      <section className="acerca-bloque acerca-quien-soy">
        <h2>¿Quién está detrás?</h2>
        <div className="acerca-perfil">
          <div className="acerca-avatar">L</div>
          <div>
            <h3>Lautaro</h3>
            <p className="acerca-rol">Desarrollador — Santiago del Estero, Argentina</p>
            <p>
             Mi Nombre es Lautaro Tengo 19 años Soy estudiante de Tecnicatura en Desarrollo de Software, y armé este proyecto
              para resolver un problema bien concreto: los bares de mi ciudad manejando
              cartas desactualizadas o gastando en reimpresiones cada vez que cambia un precio.
            </p>
            <p>
              Este es un proyecto en desarrollo activo — si sos dueño de un bar y querés
              probarlo, o tenés una idea para mejorarlo, ¡es bienvenida!
            </p>
          </div>
        </div>
      </section>

      <section className="acerca-cta">
        <h2>¿Tenés un bar?</h2>
        <p>Sumalo a la plataforma en un par de minutos.</p>
        <Link to="/register" className="acerca-cta-boton">Registrar mi bar</Link>
      </section>
    </div>
  );
}
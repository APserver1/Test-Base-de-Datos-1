import './Pages.css';

export default function Home() {
  return (
    <div className="page-container">
      <div className="hero">
        <h1>Bienvenido a Corredor Cosmico</h1>
        <p>Tu plataforma intergaláctica para el manejo de información.</p>
      </div>
      <div className="features">
        <div className="feature-card">
          <h3>Sistema de Autenticación</h3>
          <p>Regístrate e inicia sesión de forma segura.</p>
        </div>
        <div className="feature-card">
          <h3>Base de Datos Propia</h3>
          <p>Conectado a CCDatabase (localmente o en la nube mediante túneles/API).</p>
        </div>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { Database, Home, LogIn, UserPlus } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="brand-link">
          <h2>Corredor Cosmico</h2>
        </Link>
      </div>
      <div className="navbar-links">
        <Link to="/" className="nav-item">
          <Home size={18} /> Inicio
        </Link>
        <Link to="/test" className="nav-item">
          <Database size={18} /> Base de Datos
        </Link>
        <div className="auth-buttons">
          <Link to="/login" className="btn btn-outline">
            <LogIn size={16} /> Iniciar Sesión
          </Link>
          <Link to="/register" className="btn btn-primary">
            <UserPlus size={16} /> Registrarse
          </Link>
        </div>
      </div>
    </nav>
  );
}

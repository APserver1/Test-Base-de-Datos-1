import { useState, useEffect } from 'react';
import axios from 'axios';
import './Pages.css';

// URL de la base de datos local (debes cambiar esto si usas un túnel como ngrok o cloudflare)
// Usa variables de entorno (VITE_API_URL) y si no existe usa localhost
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const API_URL = `${API_BASE}/api/test`;

export default function TestPage() {
  const [mensaje, setMensaje] = useState('');
  const [datos, setDatos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const cargarDatos = async () => {
    try {
      const response = await axios.get(API_URL);
      setDatos(response.data.data);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Error al conectar con CCDatabase. Asegúrate de que el servidor .bat esté ejecutándose.');
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleGuardar = async (e) => {
    e.preventDefault();
    if (!mensaje.trim()) return;
    
    setLoading(true);
    try {
      await axios.post(API_URL, { mensaje });
      setMensaje('');
      await cargarDatos();
    } catch (err) {
      console.error(err);
      setError('Error al guardar el mensaje en CCDatabase.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h2>Prueba de Conexión a CCDatabase</h2>
      <p>Guarda información en tu base de datos local desde esta página.</p>
      
      {error && <div className="error-alert">{error}</div>}

      <div className="test-layout">
        <div className="form-section">
          <form onSubmit={handleGuardar} className="test-form">
            <div className="form-group">
              <label>Escribe un mensaje para guardar en la tabla 'Test'</label>
              <textarea 
                rows="4"
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                placeholder="Hola desde Corredor Cosmico..."
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Guardando...' : 'Guardar en Base de Datos'}
            </button>
          </form>
        </div>

        <div className="data-section">
          <h3>Datos Guardados en CCDatabase</h3>
          <div className="data-list">
            {datos.length === 0 ? (
              <p className="no-data">No hay datos en la tabla. ¡Escribe algo!</p>
            ) : (
              datos.map((item) => (
                <div key={item.id} className="data-item">
                  <p className="data-msg">{item.mensaje}</p>
                  <small className="data-date">
                    ID: {item.id} | Fecha: {new Date(item.fecha).toLocaleString()}
                  </small>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

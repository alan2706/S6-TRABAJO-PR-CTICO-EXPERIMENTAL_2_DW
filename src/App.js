import React, { useState } from 'react';

function App() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [errores, setErrores] = useState({});

  const validar = () => {
    const nuevosErrores = {};

    if (nombre.trim() === '') {
      nuevosErrores.nombre = 'El nombre es obligatorio.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      nuevosErrores.correo = 'El correo no tiene un formato válido.';
    }

    if (contrasena.length < 8) {
      nuevosErrores.contrasena = 'La contraseña debe tener al menos 8 caracteres.';
    }

    return nuevosErrores;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const erroresEncontrados = validar();
    if (Object.keys(erroresEncontrados).length > 0) {
      setErrores(erroresEncontrados);
    } else {
      setErrores({});
      alert('¡Registro exitoso!');
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">Formulario de Registro</h2>
            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">Nombre:</label>
                <input
                  type="text"
                  className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
                  placeholder="Ingresa tu nombre"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
                {errores.nombre && (
                  <div className="invalid-feedback">{errores.nombre}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Correo:</label>
                <input
                  type="email"
                  className={`form-control ${errores.correo ? 'is-invalid' : ''}`}
                  placeholder="Ingresa tu correo"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                />
                {errores.correo && (
                  <div className="invalid-feedback">{errores.correo}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Contraseña:</label>
                <input
                  type="password"
                  className={`form-control ${errores.contrasena ? 'is-invalid' : ''}`}
                  placeholder="Ingresa tu contraseña"
                  value={contrasena}
                  onChange={(e) => setContrasena(e.target.value)}
                />
                {errores.contrasena && (
                  <div className="invalid-feedback">{errores.contrasena}</div>
                )}
              </div>

              <div className="d-grid">
                <button type="submit" className="btn btn-primary">
                  Registrarse
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
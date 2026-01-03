import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    setError("");

    // MOCK (por ahora): si hay algo escrito, entra
    if (username.trim() && password.trim()) {
      localStorage.setItem("token", "demo-token");
      navigate("/");
    } else {
      setError("Usuario y contraseña son obligatorios.");
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-6 col-lg-4">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="mb-3">Iniciar sesión</h3>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={onSubmit}>
              <div className="mb-3">
                <label className="form-label">Usuario</label>
                <input
                  className="form-control"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Contraseña</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="1234"
                />
              </div>

              <button className="btn btn-primary w-100">Entrar</button>
            </form>

            <p className="text-muted mt-3 mb-0" style={{ fontSize: 12 }}>
              * Login simulado. Luego lo conectamos al backend con JWT.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

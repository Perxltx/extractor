import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          IA Extractor
        </Link>

        <div className="d-flex gap-2">
          {token ? (
            <>
              <Link className="btn btn-outline-primary btn-sm" to="/upload">
                Subir imagen
              </Link>
              <button className="btn btn-outline-danger btn-sm" onClick={logout}>
                Salir
              </button>
            </>
          ) : (
            <Link className="btn btn-primary btn-sm" to="/login">
              Iniciar sesión
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

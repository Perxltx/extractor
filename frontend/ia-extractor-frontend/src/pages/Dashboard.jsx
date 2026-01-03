import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="row g-3">
      <div className="col-12">
        <div className="card shadow-sm">
          <div className="card-body">
            <h2 className="mb-1">Panel</h2>
            <p className="text-muted mb-0">
              Desde aquí puedes subir imágenes y consultar resultados.
            </p>
          </div>
        </div>
      </div>

      <div className="col-12 col-lg-6">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h5 className="mb-2">Acción rápida</h5>
            <p className="text-muted">
              Sube una imagen y extrae datos estructurados con IA.
            </p>
            <Link to="/upload" className="btn btn-primary">
              Ir a subida
            </Link>
          </div>
        </div>
      </div>

      <div className="col-12 col-lg-6">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h5 className="mb-2">Historial (simulado)</h5>
            <p className="text-muted">
              Aquí mostraremos ejecuciones anteriores (cuando conectemos backend).
            </p>

            <ul className="list-group">
              <li className="list-group-item d-flex justify-content-between">
                Ticket_01.jpg <span className="badge text-bg-success">OK</span>
              </li>
              <li className="list-group-item d-flex justify-content-between">
                INE_02.png <span className="badge text-bg-warning">Pendiente</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

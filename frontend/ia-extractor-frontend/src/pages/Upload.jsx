import React, { useState } from "react";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    // MOCK: simulamos “IA”
    setResult({
      extracted_text: "TOTAL: $123.45\nFECHA: 2026-01-03\nFOLIO: ABC123",
      extracted_json: { total: 123.45, date: "2026-01-03", folio: "ABC123" }
    });
  };

  return (
    <div className="row g-3">
      <div className="col-12 col-lg-6">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="mb-3">Subir imagen</h3>

            <form onSubmit={onSubmit}>
              <div className="mb-3">
                <label className="form-label">Selecciona una imagen</label>
                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </div>

              <button className="btn btn-primary" disabled={!file}>
                Extraer datos
              </button>
            </form>

            {file && (
              <div className="alert alert-info mt-3 mb-0">
                Archivo seleccionado: <b>{file.name}</b>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="col-12 col-lg-6">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="mb-3">Resultado</h3>

            {!result ? (
              <p className="text-muted">Aún no hay resultados.</p>
            ) : (
              <>
                <h6>Texto extraído</h6>
                <pre className="bg-light p-2 rounded">{result.extracted_text}</pre>

                <h6>JSON estructurado</h6>
                <pre className="bg-light p-2 rounded">
                  {JSON.stringify(result.extracted_json, null, 2)}
                </pre>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

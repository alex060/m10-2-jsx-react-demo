import { useState } from 'react';

// [CLAVE EXPOSICIÓN 1] REGLAS SINTÁCTICAS FUNDAMENTALES DE JSX
// Fragmentos (<>...</>), cierre obligatorio (<input />, <br />), className, htmlFor
// y componentes personalizados empezando por mayúscula.

function EtiquetaInfo({ texto }) {
  return <span className="pill">{texto}</span>;
}

export default function SintaxisYFragmentos() {
  const [nombreAlumno, setNombreAlumno] = useState('');

  const nombreLimpio = nombreAlumno.trim();
  const tieneError = nombreAlumno.length > 0 && nombreLimpio.length < 3;
  const esValido = nombreLimpio.length >= 3;

  return (
    <>
      <section className="card">
        <h2>1. Reglas Sintácticas y Fragmentos (&lt;&gt;...&lt;/&gt;)</h2>
        <p className="subtitle">
          JSX parece HTML, pero se compila a llamadas de JavaScript (<code className="code-inline">_jsx()</code>).
          Por eso es más estricto que HTML5.
        </p>

        <div className="grid-2">
          <div className="box box-success">
            <h3>Atributos adaptados a JavaScript y validación</h3>
            <label htmlFor="campo-alumno">
              Nombre del alumno (<code className="code-inline">htmlFor</code> en lugar de <code className="code-inline">for</code>):
            </label>
            <input
              id="campo-alumno"
              type="text"
              className="input"
              placeholder="Ej.: Elena Martínez"
              value={nombreAlumno}
              onChange={(e) => setNombreAlumno(e.target.value)}
            />

            {/* Validación reactiva: solo avisamos si hay texto escrito pero no llega a 3 caracteres */}
            {tieneError && (
              <p role="alert" style={{ color: 'var(--red)', marginTop: '0.6rem', fontWeight: 600, fontSize: '0.9rem' }}>
                El nombre debe tener al menos 3 caracteres.
              </p>
            )}

            {esValido && (
              <p style={{ color: 'var(--green)', marginTop: '0.6rem', fontWeight: 600, fontSize: '0.92rem' }}>
                Bienvenido/a al portal, {nombreLimpio}
              </p>
            )}
          </div>

          <div className="box box-warn">
            <h3>Componentes en Mayúscula vs. HTML</h3>
            <p style={{ marginBottom: '0.75rem', color: 'var(--text-soft)', fontSize: '0.9rem' }}>
              Abajo renderizamos un componente propio <code className="code-inline">&lt;EtiquetaInfo /&gt;</code>:
            </p>
            <EtiquetaInfo texto="Componente con inicial Mayúscula" />
            <br />
            <br />
            <small style={{ color: 'var(--muted)' }}>
              Nota: los saltos de línea anteriores usan <code className="code-inline">&lt;br /&gt;</code> cerrado.
            </small>
          </div>
        </div>

        <p className="file-hint">
          Archivo para mostrar en VS Code: <code className="code-inline">src/components/01_SintaxisYFragmentos.jsx</code>
        </p>
      </section>
    </>
  );
}

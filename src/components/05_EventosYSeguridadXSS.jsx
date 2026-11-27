import { useState } from 'react';

// [CLAVE EXPOSICIÓN 5] EVENTOS EN JSX Y SEGURIDAD AUTOMÁTICA CONTRA XSS
// Los eventos pasan referencias de función (onClick={fn}) o lambdas para argumentos,
// y JSX escapa cualquier HTML/JS dentro de { } evitando inyección XSS.

const PAYLOADS_XSS = [
  {
    etiqueta: 'Cargar payload XSS de prueba 1 (script)',
    valor: "<script>alert('XSS')</script>"
  },
  {
    etiqueta: 'Cargar payload XSS de prueba 2 (img onerror)',
    valor: '<img src="x" onerror="alert(\'XSS\')" />'
  },
  {
    etiqueta: 'Cargar payload XSS de prueba 3 (svg onload)',
    valor: '<svg onload="console.log(\'XSS ejecutado\')"><a href="javascript:alert(1)">Pulsa</a></svg>'
  }
];

export default function EventosYSeguridadXSS() {
  const [historial, setHistorial] = useState([]);
  const [entradaUsuario, setEntradaUsuario] = useState(
    "<img src=x onerror=\"alert('Ataque XSS')\" /> <script>alert('Hack')</script>"
  );

  const registrarEvento = (descripcion) => {
    const nuevo = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      texto: `${descripcion} (${new Date().toLocaleTimeString()})`
    };
    // Conservamos únicamente los últimos 5 eventos
    setHistorial((prev) => [nuevo, ...prev].slice(0, 5));
  };

  const manejarClickSimple = () => {
    registrarEvento('Clic simple con onClick={fn}');
  };

  const manejarConParametro = (accion) => {
    registrarEvento(`Acción con parámetro: "${accion}"`);
  };

  const cargarPayload = (payload, numero) => {
    setEntradaUsuario(payload);
    registrarEvento(`Cargado payload XSS de prueba #${numero}`);
  };

  return (
    <section className="card">
      <h2>5. Manejo de Eventos y Protección Nativa contra XSS</h2>
      <p className="subtitle">
        Prueba los botones de eventos y comprueba cómo JSX neutraliza automáticamente código HTML/JS malicioso.
      </p>

      <div className="grid-2">
        <div className="box box-success">
          <h3>Historial de eventos (últimos 5)</h3>

          <div className="btn-row">
            <button type="button" className="btn" onClick={manejarClickSimple}>
              onClick=&#123;fn&#125;
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => manejarConParametro('Exportar PDF')}
            >
              onClick=&#123;() =&gt; fn(arg)&#125;
            </button>
            <button
              type="button"
              className="btn btn-danger"
              disabled={historial.length === 0}
              onClick={() => setHistorial([])}
            >
              Limpiar historial
            </button>
          </div>

          {historial.length === 0 ? (
            <p style={{ marginTop: '0.85rem', fontSize: '0.88rem', color: 'var(--muted)' }}>
              No hay eventos registrados todavía. Pulsa algún botón para empezar.
            </p>
          ) : (
            <ul className="list">
              {historial.map((ev) => (
                <li key={ev.id} className="list-item" style={{ fontSize: '0.86rem' }}>
                  <span>{ev.texto}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="box box-warn">
          <h3>Escapado automático contra XSS</h3>
          <label htmlFor="xss-input">Introduce HTML o un payload XSS:</label>
          <input
            id="xss-input"
            type="text"
            className="input"
            value={entradaUsuario}
            onChange={(e) => setEntradaUsuario(e.target.value)}
          />

          <div className="btn-row">
            {PAYLOADS_XSS.map((item, idx) => (
              <button
                key={item.etiqueta}
                type="button"
                className="btn btn-secondary"
                onClick={() => cargarPayload(item.valor, idx + 1)}
              >
                {item.etiqueta}
              </button>
            ))}
          </div>

          <div
            style={{
              marginTop: '0.75rem',
              padding: '0.65rem',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              fontFamily: 'Consolas, monospace',
              fontSize: '0.85rem',
              wordBreak: 'break-all'
            }}
          >
            Salida renderizada segura: {entradaUsuario}
          </div>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/05_EventosYSeguridadXSS.jsx</code>
      </p>
    </section>
  );
}

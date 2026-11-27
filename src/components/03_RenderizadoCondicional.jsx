import { useState } from 'react';

// [CLAVE EXPOSICIÓN 3] RENDERIZADO CONDICIONAL Y LA "TRAMPA DEL 0"
// Para usar && con contadores numéricos siempre convertimos a booleano (> 0)
// para evitar que React renderice el número 0 suelto en el DOM.

export default function RenderizadoCondicional() {
  const [cargando, setCargando] = useState(false);
  const [sesionIniciada, setSesionIniciada] = useState(true);
  const [notificaciones, setNotificaciones] = useState(0);

  // 1. PATRÓN EARLY RETURN
  if (cargando) {
    return (
      <section className="card">
        <h2>Cargando módulo mediante Early Return...</h2>
        <p className="subtitle">El componente retornó antes de evaluar el JSX principal.</p>
        <button type="button" className="btn" onClick={() => setCargando(false)}>
          Finalizar simulación de carga
        </button>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>3. Renderizado Condicional (y la Trampa del 0)</h2>
      <p className="subtitle">
        Demostración interactiva de early return, ternario y operador lógico && sin bug de 0 en pantalla.
      </p>

      <div className="btn-row" style={{ marginBottom: '1rem' }}>
        <button type="button" className="btn btn-secondary" onClick={() => setCargando(true)}>
          Probar Early Return (Cargando)
        </button>
        <button type="button" className="btn" onClick={() => setSesionIniciada((prev) => !prev)}>
          Alternar Sesión ({sesionIniciada ? 'Activa' : 'Cerrada'})
        </button>
        <button type="button" className="btn" onClick={() => setNotificaciones((n) => n + 1)}>
          +1 Notificación ({notificaciones})
        </button>
        <button
          type="button"
          className="btn btn-danger"
          disabled={notificaciones === 0}
          onClick={() => setNotificaciones(0)}
        >
          Marcar todas como leídas
        </button>
      </div>

      <div className="grid-2">
        {/* 2. OPERADOR TERNARIO */}
        <div className="box box-success">
          <h3>Operador Ternario (? :)</h3>
          <p>
            Estado actual:{' '}
            {sesionIniciada ? (
              <span className="badge badge-ok">Usuario autenticado</span>
            ) : (
              <span className="badge badge-fail">Acceso como invitado</span>
            )}
          </p>
        </div>

        {/* 3. OPERADOR && CORREGIDO (SIN TRAMPA DEL 0) */}
        <div className="box box-success">
          <h3>Gestión segura de avisos (sin Trampa del 0)</h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-soft)', marginBottom: '0.6rem' }}>
            La expresión <code className="code-inline">notificaciones &gt; 0 &amp;&amp; ...</code> evalúa un booleano estricto y evita pintar un <code className="code-inline">0</code> suelto.
          </p>

          {notificaciones > 0 && (
            <p style={{ color: 'var(--amber)', fontWeight: 'bold' }}>
              Tienes {notificaciones} {notificaciones === 1 ? 'aviso pendiente' : 'avisos pendientes'}
            </p>
          )}

          {notificaciones === 0 && (
            <p style={{ color: 'var(--green)', fontWeight: 600 }}>
              Estás al día. No tienes notificaciones pendientes
            </p>
          )}
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/03_RenderizadoCondicional.jsx</code>
      </p>
    </section>
  );
}

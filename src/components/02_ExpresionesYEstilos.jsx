import { useState } from 'react';

// [CLAVE EXPOSICIÓN 2] EXPRESIONES JAVASCRIPT { } Y ESTILOS EN LÍNEA
// Dentro de { } se evalúan expresiones (cálculos, llamadas a funciones, ternarios)
// y los estilos en línea usan un objeto JS en camelCase con doble llave style={{ ... }}.

const formatearEuros = (cantidad) => `${cantidad.toFixed(2)} €`;

const TIPOS_IVA = [
  { etiqueta: 'General (21%)', valor: 0.21 },
  { etiqueta: 'Reducido (10%)', valor: 0.1 },
  { etiqueta: 'Superreducido (4%)', valor: 0.04 }
];

export default function ExpresionesYEstilos() {
  const [precioBase, setPrecioBase] = useState(100);
  const [descuento, setDescuento] = useState(0);
  const [tipoIva, setTipoIva] = useState(0.21);
  const [colorDestacado, setColorDestacado] = useState('#38bdf8');

  // Cálculos fiscales derivados del estado actual
  const importeDescontado = precioBase * (descuento / 100);
  const baseImponible = precioBase - importeDescontado;
  const cuotaIva = baseImponible * tipoIva;
  const totalFinal = baseImponible + cuotaIva;

  const manejarCambioDescuento = (e) => {
    const valor = Number(e.target.value);
    if (Number.isNaN(valor)) {
      setDescuento(0);
      return;
    }
    // Limitamos el descuento comercial entre 0% y 50%
    setDescuento(Math.min(50, Math.max(0, valor)));
  };

  const estiloTarjetaDinamica = {
    backgroundColor: 'var(--surface-alt)',
    border: `2px solid ${colorDestacado}`,
    borderRadius: '10px',
    padding: '1rem',
    transition: 'border-color 0.2s ease'
  };

  return (
    <section className="card">
      <h2>2. Expresiones JavaScript &#123; &#125; y Estilos en Línea</h2>
      <p className="subtitle">
        Las llaves son una ventana directa a JavaScript dentro del marcado JSX.
      </p>

      <div className="grid-2">
        <div className="box">
          <h3>Calculadora fiscal con descuentos e IVA</h3>

          <label htmlFor="precio-input">Precio base (€):</label>
          <input
            id="precio-input"
            type="number"
            min="0"
            className="input"
            value={precioBase}
            onChange={(e) => setPrecioBase(Math.max(0, Number(e.target.value) || 0))}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.75rem' }}>
            <div>
              <label htmlFor="iva-select">Tipo de IVA:</label>
              <select
                id="iva-select"
                className="input"
                value={tipoIva}
                onChange={(e) => setTipoIva(Number(e.target.value))}
              >
                {TIPOS_IVA.map((iva) => (
                  <option key={iva.etiqueta} value={iva.valor}>
                    {iva.etiqueta}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="descuento-input">Descuento (% · 0 a 50):</label>
              <input
                id="descuento-input"
                type="number"
                min="0"
                max="50"
                className="input"
                value={descuento}
                onChange={manejarCambioDescuento}
              />
            </div>
          </div>

          <ul className="list">
            <li className="list-item">
              <span>Precio Base:</span>
              <strong>{formatearEuros(precioBase)}</strong>
            </li>
            <li className="list-item">
              <span>Importe Descontado ({descuento}%):</span>
              <strong>-{formatearEuros(importeDescontado)}</strong>
            </li>
            <li className="list-item">
              <span>Base Imponible:</span>
              <strong>{formatearEuros(baseImponible)}</strong>
            </li>
            <li className="list-item">
              <span>Cuota de IVA ({Math.round(tipoIva * 100)}%):</span>
              <strong>{formatearEuros(cuotaIva)}</strong>
            </li>
            <li className="list-item">
              <span>Total Final:</span>
              <strong
                style={{
                  color: descuento > 0 ? 'var(--green)' : 'inherit',
                  fontSize: '1.08rem'
                }}
              >
                {formatearEuros(totalFinal)}
              </strong>
            </li>
          </ul>
        </div>

        <div style={estiloTarjetaDinamica}>
          <h3 style={{ color: colorDestacado, marginTop: 0 }}>
            Estilos en línea con style=&#123;&#123; camelCase &#125;&#125;
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-soft)' }}>
            El borde y el título de este recuadro se calculan dinámicamente desde un objeto
            JavaScript usando <code className="code-inline">border</code> y <code className="code-inline">color</code>.
          </p>
          <p style={{ fontSize: '0.88rem', color: 'var(--muted)', marginTop: '0.65rem' }}>
            Valores ignorados por React en JSX: [{true}{false}{null}{undefined}] (no pintan nada).
          </p>

          <div className="btn-row">
            <button type="button" className="btn" onClick={() => setColorDestacado('#38bdf8')}>
              Azul Cyan
            </button>
            <button type="button" className="btn" style={{ backgroundColor: '#059669' }} onClick={() => setColorDestacado('#10b981')}>
              Verde Esmeralda
            </button>
            <button type="button" className="btn" style={{ backgroundColor: '#d97706' }} onClick={() => setColorDestacado('#f59e0b')}>
              Ámbar
            </button>
          </div>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/02_ExpresionesYEstilos.jsx</code>
      </p>
    </section>
  );
}

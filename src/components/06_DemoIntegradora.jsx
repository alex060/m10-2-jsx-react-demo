import { useEffect, useRef, useState } from 'react';
import ResumenKPIs from './ResumenKPIs.jsx';

// [CLAVE EXPOSICIÓN 6] DEMO INTEGRADORA DE TODAS LAS CARACTERÍSTICAS DE JSX
// Reúne composición de componentes, props, listas con key, expresiones,
// renderizado condicional y persistencia en localStorage.

const CLAVE_STORAGE = 'm10_2_expedientes_dam2';

const EXPEDIENTES_INICIALES = [
  { id: 101, nombre: 'Lucía Serrano', nota: 8.7, modulos: ['DI', 'PSP', 'AD'] },
  { id: 102, nombre: 'Marcos Vega', nota: 4.3, modulos: ['DI', 'SGE'] },
  { id: 103, nombre: 'Sofía Navarro', nota: 9.5, modulos: ['DI', 'PSP', 'AD', 'PMDM'] }
];

function cargarExpedientesIniciales() {
  try {
    const guardado = localStorage.getItem(CLAVE_STORAGE);
    if (!guardado) return EXPEDIENTES_INICIALES;
    const parseado = JSON.parse(guardado);
    return Array.isArray(parseado) ? parseado : EXPEDIENTES_INICIALES;
  } catch {
    return EXPEDIENTES_INICIALES;
  }
}

function TarjetaExpediente({ alumno, seleccionado, onSeleccionar }) {
  const aprobado = alumno.nota >= 5;

  return (
    <article
      className="box"
      style={{
        borderColor: seleccionado ? 'var(--primary)' : 'var(--border)',
        borderWidth: seleccionado ? '2px' : '1px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>{alumno.nombre}</h3>
        <span className={`badge ${aprobado ? 'badge-ok' : 'badge-fail'}`}>
          {aprobado ? `Aprobado (${alumno.nota})` : `Pendiente (${alumno.nota})`}
        </span>
      </div>

      {alumno.modulos.length > 0 && (
        <div className="btn-row" style={{ marginTop: '0.6rem' }}>
          {alumno.modulos.map((mod) => (
            <span key={`${alumno.id}-${mod}`} className="code-inline">
              {mod}
            </span>
          ))}
        </div>
      )}

      <div className="btn-row">
        <button type="button" className="btn" onClick={() => onSeleccionar(alumno)}>
          {seleccionado ? 'Expediente seleccionado' : 'Seleccionar expediente'}
        </button>
      </div>
    </article>
  );
}

export default function DemoIntegradora() {
  const [expedientes, setExpedientes] = useState(cargarExpedientesIniciales);
  const omitirGuardadoRef = useRef(false);
  const [soloAprobados, setSoloAprobados] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState('nota-desc');
  const [seleccionado, setSeleccionado] = useState(null);

  // Guardamos automáticamente en localStorage cada vez que cambia la lista de expedientes
  useEffect(() => {
    if (omitirGuardadoRef.current) {
      omitirGuardadoRef.current = false;
      return;
    }
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(expedientes));
    } catch {
      // Ignoramos errores de almacenamiento en entornos restringidos
    }
  }, [expedientes]);

  const restablecerDatosIniciales = () => {
    omitirGuardadoRef.current = true;
    localStorage.removeItem(CLAVE_STORAGE);
    setExpedientes(EXPEDIENTES_INICIALES);
    setSeleccionado(null);
  };

  // Estado del formulario controlado de alta
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [nuevaNota, setNuevaNota] = useState('');
  const [nuevosModulos, setNuevosModulos] = useState('');
  const [errorFormulario, setErrorFormulario] = useState('');

  const manejarAlta = (e) => {
    e.preventDefault();
    const nombreLimpio = nuevoNombre.trim();
    const notaNum = Number(nuevaNota);

    if (!nombreLimpio) {
      setErrorFormulario('El nombre completo es obligatorio.');
      return;
    }

    if (nuevaNota === '' || Number.isNaN(notaNum) || notaNum < 0 || notaNum > 10) {
      setErrorFormulario('La nota debe ser un número entre 0 y 10.');
      return;
    }

    // Parseamos los módulos separados por comas evitando elementos vacíos o repetidos
    const listaModulos = Array.from(
      new Set(
        nuevosModulos
          .split(',')
          .map((m) => m.trim().toUpperCase())
          .filter(Boolean)
      )
    );

    const nuevoExpediente = {
      id: Date.now(),
      nombre: nombreLimpio,
      nota: Number(notaNum.toFixed(1)),
      modulos: listaModulos
    };

    setExpedientes((prev) => [nuevoExpediente, ...prev]);
    setNuevoNombre('');
    setNuevaNota('');
    setNuevosModulos('');
    setErrorFormulario('');
  };

  const termino = busqueda.trim().toLowerCase();

  const listaFiltrada = expedientes
    .filter((alumno) => {
      const cumpleAprobado = soloAprobados ? alumno.nota >= 5 : true;
      const cumpleNombre = alumno.nombre.toLowerCase().includes(termino);
      return cumpleAprobado && cumpleNombre;
    })
    .sort((a, b) => {
      if (orden === 'nota-desc') return b.nota - a.nota;
      if (orden === 'nota-asc') return a.nota - b.nota;
      return a.nombre.localeCompare(b.nombre, 'es');
    });

  return (
    <>
      <section className="card">
        <h2>6. Ejemplo Integrador: Panel de Expedientes DAM2</h2>
        <p className="subtitle">
          Composición de componentes reutilizables aplicando todas las reglas de JSX.
        </p>

        <ResumenKPIs alumnos={listaFiltrada} />

        <form onSubmit={manejarAlta} className="box" style={{ marginBottom: '1rem' }}>
          <h3 style={{ marginTop: 0 }}>Alta de nuevo expediente</h3>
          <div className="grid-3" style={{ marginBottom: '0.5rem' }}>
            <div>
              <label htmlFor="alta-nombre">Nombre completo *</label>
              <input
                id="alta-nombre"
                type="text"
                className="input"
                placeholder="Ej.: Carlos Gómez"
                value={nuevoNombre}
                onChange={(e) => {
                  setNuevoNombre(e.target.value);
                  if (errorFormulario) setErrorFormulario('');
                }}
              />
            </div>

            <div>
              <label htmlFor="alta-nota">Nota (0 - 10) *</label>
              <input
                id="alta-nota"
                type="number"
                step="0.1"
                min="0"
                max="10"
                className="input"
                placeholder="Ej.: 7.5"
                value={nuevaNota}
                onChange={(e) => {
                  setNuevaNota(e.target.value);
                  if (errorFormulario) setErrorFormulario('');
                }}
              />
            </div>

            <div>
              <label htmlFor="alta-modulos">Módulos (separados por comas)</label>
              <input
                id="alta-modulos"
                type="text"
                className="input"
                placeholder="Ej.: DI, PSP, AD"
                value={nuevosModulos}
                onChange={(e) => setNuevosModulos(e.target.value)}
              />
            </div>
          </div>

          {errorFormulario && (
            <p role="alert" className="alert-error" style={{ marginBottom: '0.5rem' }}>
              {errorFormulario}
            </p>
          )}

          <button type="submit" className="btn">
            Añadir expediente
          </button>
        </form>

        <div className="grid-2" style={{ marginBottom: '0.9rem' }}>
          <div>
            <label htmlFor="buscar-expediente">Buscar alumno por nombre:</label>
            <input
              id="buscar-expediente"
              type="text"
              className="input"
              placeholder="Ej.: Lucía, Marcos..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="orden-expediente">Ordenar expedientes por:</label>
            <select
              id="orden-expediente"
              className="input"
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
            >
              <option value="nota-desc">Nota (mayor a menor)</option>
              <option value="nota-asc">Nota (menor a mayor)</option>
              <option value="nombre-asc">Nombre (A–Z)</option>
            </select>
          </div>
        </div>

        <div className="btn-row" style={{ marginBottom: '1rem', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSoloAprobados((prev) => !prev)}
          >
            {soloAprobados ? 'Mostrar todos los alumnos' : 'Filtrar solo aprobados (>= 5)'}
          </button>

          <button
            type="button"
            className="btn btn-danger"
            onClick={restablecerDatosIniciales}
          >
            Restablecer datos iniciales
          </button>

          {seleccionado && (
            <span className="pill">
              Seleccionado: {seleccionado.nombre} (ID #{seleccionado.id})
            </span>
          )}
        </div>

        {listaFiltrada.length === 0 ? (
          <div className="box box-warn">
            <p style={{ color: 'var(--text-soft)', fontWeight: 600 }}>
              No se encontraron expedientes con esos criterios
            </p>
          </div>
        ) : (
          <div className="grid-2">
            {listaFiltrada.map((alumno) => (
              <TarjetaExpediente
                key={alumno.id}
                alumno={alumno}
                seleccionado={seleccionado?.id === alumno.id}
                onSeleccionar={setSeleccionado}
              />
            ))}
          </div>
        )}

        <p className="file-hint">
          Archivo para mostrar en VS Code: <code className="code-inline">src/components/06_DemoIntegradora.jsx</code>
        </p>
      </section>
    </>
  );
}

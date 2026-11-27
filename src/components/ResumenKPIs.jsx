// Componente reutilizable para mostrar métricas del grupo a partir de la prop `alumnos`
export default function ResumenKPIs({ alumnos }) {
  const totalAlumnos = alumnos.length;

  const notaMedia =
    totalAlumnos > 0
      ? alumnos.reduce((suma, alumno) => suma + alumno.nota, 0) / totalAlumnos
      : 0;

  const totalAprobados = alumnos.filter((alumno) => alumno.nota >= 5).length;
  const porcentajeAprobados =
    totalAlumnos > 0 ? (totalAprobados / totalAlumnos) * 100 : 0;

  return (
    <div className="grid-3" aria-label="Resumen de indicadores">
      <div className="kpi-card">
        <span className="kpi-label">Total de alumnos</span>
        <strong className="kpi-value">{totalAlumnos}</strong>
      </div>

      <div className="kpi-card">
        <span className="kpi-label">Nota media del grupo</span>
        <strong className="kpi-value">{notaMedia.toFixed(2)}</strong>
      </div>

      <div className="kpi-card">
        <span className="kpi-label">Porcentaje de aprobados</span>
        <strong className="kpi-value">{porcentajeAprobados.toFixed(1)}%</strong>
      </div>
    </div>
  );
}

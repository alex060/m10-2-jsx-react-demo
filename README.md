# M10.2. Evolución de Aplicación React (JSX)

**Alumno:** Alejandro Díaz  
**Módulo:** Desarrollo de Interfaces (2º DAM)  
**Despliegue en producción (Vercel):** *(pendiente de añadir URL tras importar el repositorio en Vercel)*

## Resumen de mejoras implementadas (Tickets 01–10)

1. **Ticket 01 — Identidad Corporativa y Selector de Tema (`src/App.jsx`, `src/index.css`):** Botón en la cabecera para alternar entre modo oscuro y modo claro mediante variables CSS y `<footer>` con nombre completo, módulo y año dinámico.
2. **Ticket 02 — Validación Reactiva (`src/components/01_SintaxisYFragmentos.jsx`):** Input `#campo-alumno` controlado con `useState`, aviso de error con `role="alert"` si tiene menos de 3 caracteres y saludo dinámico en tiempo real.
3. **Ticket 03 — Calculadora Fiscal (`src/components/02_ExpresionesYEstilos.jsx`):** Selector de tipo de IVA (21%, 10%, 4%), descuento entre 0% y 50%, desglose completo con 2 decimales y resaltado en verde del total cuando hay descuento.
4. **Ticket 04 — Bug del `0` y Estado Vacío (`src/components/03_RenderizadoCondicional.jsx`):** Corrección de `notificaciones > 0 && ...`, botón "Marcar todas como leídas" deshabilitado cuando el contador es `0` y mensaje de bandeja vacía.
5. **Ticket 05 — Buscador y Control de Duplicados (`src/components/04_ListasYKeys.jsx`):** Validación insensible a mayúsculas/minúsculas para evitar módulos duplicados, filtro en tiempo real por nombre o código y contador `"Mostrando X de Y módulos"`.
6. **Ticket 06 — Auditoría de Eventos y XSS (`src/components/05_EventosYSeguridadXSS.jsx`):** Historial de los últimos 5 eventos con `.map()` y `key` única, botón "Limpiar historial" y 3 botones de carga rápida de payloads XSS para verificar el escapado automático de JSX.
7. **Ticket 07 — Buscador y Ordenación de Expedientes (`src/components/06_DemoIntegradora.jsx`):** Filtro combinado por nombre y aprobados, selector de ordenación (nota descendente, ascendente y nombre A–Z) y estado vacío.
8. **Ticket 08 — Alta Dinámica de Expedientes (`src/components/06_DemoIntegradora.jsx`):** Conversión de la lista a estado reactivo y formulario controlado para añadir nuevos alumnos con validación y limpieza automática.
9. **Ticket 09 — Cuadro de Mando Reutilizable (`src/components/ResumenKPIs.jsx`):** Componente desacoplado que calcula total de alumnos, nota media con 2 decimales y porcentaje de aprobados sobre la lista actual.
10. **Ticket 10 — Persistencia y Calidad de Producción (`src/components/06_DemoIntegradora.jsx`):** Guardado y carga automática en `localStorage`, botón "Restablecer datos iniciales" y verificación de build limpio con Vite.

## Puesta en marcha

```bash
npm install
npm run dev
npm run build
```

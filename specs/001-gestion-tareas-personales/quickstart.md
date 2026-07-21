# Quickstart: Gestión de Tareas Personales (misTareas)

**Feature**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Contract**: [contracts/task-service.contract.md](./contracts/task-service.contract.md)

## Prerequisitos

- Un navegador web moderno (Chrome, Firefox o Safari, últimas versiones).
- Node.js 18+ instalado, solo para correr las pruebas unitarias de
  `taskService.js` (no se necesita para usar la app).
- Ningún paso de instalación ni build: la app es HTML/CSS/JS estático.

## Ejecutar la app

1. Abrir `index.html` directamente en el navegador, o servirlo con
   cualquier servidor estático local (por ejemplo `python3 -m http.server`
   desde la raíz del proyecto) y navegar a la URL servida.
2. La pantalla de bienvenida debe mostrar el título "Tus tareas del día", la
   fecha actual y los tres accesos: "Ver mi día", "Ver Todas las Tareas",
   "Ver Cumplidas" (FR-023).

## Ejecutar las pruebas unitarias

```bash
node --test
```

(Se ejecuta sin argumentos: en este entorno, pasarle explícitamente la
carpeta `tests/unit` como argumento falla con `MODULE_NOT_FOUND`. Sin
argumentos, `node --test` descubre automáticamente los archivos
`*.test.js` del proyecto.)

Cubre las funciones puras de `taskService.js` (validación, transiciones de
estado, ordenamiento) — ver `contracts/task-service.contract.md`.

## Validación manual end-to-end (por historia de usuario)

### US1 — Registrar y consultar una tarea

1. Crear una tarea con descripción, fecha de necesidad y urgencia →
   verificar que aparece en "Pendientes" con esos datos (AC US1.1).
2. Crear una tarea con observaciones y/o tiempo estimado → abrir su detalle
   y verificar que ambos se muestran (AC US1.2).
3. Intentar guardar sin descripción, y luego sin fecha de necesidad →
   verificar que el sistema rechaza el guardado e indica el dato faltante
   en cada caso (AC US1.3, FR-022).

### US2 — Organizar el día con vistas y contadores

1. Con tareas en distintos estados y fechas, abrir la pantalla de
   bienvenida → verificar título, fecha actual y los tres accesos
   (AC US2.1).
2. Crear tareas con `fechaNecesidad` de hoy y de otros días → entrar a "Ver
   mi día" y verificar que solo aparecen las de hoy en estado Pendiente/En
   Proceso, agrupadas por estado y ordenadas por urgencia y, a igual
   urgencia, por fecha de necesidad más próxima primero (AC US2.2).
3. Entrar a "Ver Todas las Tareas" → verificar que aparecen todas las
   Pendiente/En Proceso sin filtrar por fecha, con el mismo orden
   (AC US2.3).
4. Marcar varias tareas como Cumplidas con distintas fechas de necesidad →
   entrar a "Ver Cumplidas" y verificar que aparecen ordenadas de la fecha
   más reciente a la más antigua (AC US2.4).
5. En cualquiera de los tres listados, verificar que cada tarea muestra
   solo descripción, estado, urgencia y fecha de necesidad (AC US2.5).
6. Crear, cambiar de estado y eliminar tareas → verificar que los
   contadores de Pendientes/En Proceso/Cumplidas se actualizan
   correctamente después de cada operación (AC US2.6).

### US3 — Editar el ciclo de vida de una tarea

1. Seleccionar una tarea desde cualquier listado → verificar que se abre un
   detalle con todos sus datos y controles de edición/estado/eliminación
   sin salir de la pantalla (AC US3.1).
2. Editar cada campo (descripción, fecha, urgencia, observaciones, tiempo
   estimado) y guardar → verificar que el listado refleja los cambios de
   inmediato (AC US3.2).
3. Cambiar una tarea Pendiente → En Proceso → Cumplida → Pendiente
   (reabrir) → verificar que se mueve a la sección correcta en cada paso
   (AC US3.3–US3.5).
4. Eliminar una tarea → verificar que desaparece de todos los listados
   (AC US3.6).

### Persistencia (FR-021)

1. Crear varias tareas, recargar la página → verificar que siguen
   presentes con los mismos datos.
2. Cerrar el navegador por completo y volver a abrirlo → verificar que las
   tareas siguen disponibles.

### Compatibilidad (Constitución § Compatibilidad multiplataforma)

1. Repetir al menos los pasos de US1 y US2 con el navegador en un ancho de
   ventana angosto (~360px, simulando mobile) → verificar que todo sigue
   siendo utilizable.

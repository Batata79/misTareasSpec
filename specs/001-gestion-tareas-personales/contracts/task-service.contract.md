# Contract: taskStore + taskService

**Feature**: [spec.md](../spec.md) | **Data Model**: [data-model.md](../data-model.md)

Esta app no expone una API externa (sin backend). El "contrato" documentado
aquí es el límite interno entre la capa de persistencia (`taskStore.js`), la
capa de reglas de negocio (`taskService.js`) y las vistas (`views/`), para
que ambas puedan implementarse y probarse de forma independiente.

## `taskStore.js` — persistencia

### `loadTasks()`

- **Input**: ninguno.
- **Output**: `Array<Tarea>` — todas las tareas persistidas, o `[]` si no
  hay ninguna clave guardada todavía.
- **Errores**: si el contenido de Local Storage no es JSON válido, retorna
  `[]` (no lanza excepción) para mantener la aplicación operativa
  (Constitución § Validaciones Mínimas).

### `saveTasks(tareas)`

- **Input**: `Array<Tarea>` — la colección completa a persistir.
- **Output**: ninguno.
- **Contrato**: sobrescribe por completo la clave de Local Storage con
  `JSON.stringify(tareas)`. No hace merge parcial.

## `taskService.js` — reglas de negocio

### `createTask(datos)`

- **Input**: `{ descripcion, fechaNecesidad, urgencia, observaciones?, tiempoEstimado? }`.
- **Output**: `{ ok: true, tarea: Tarea }` en éxito, o
  `{ ok: false, error: string }` si falla la validación (FR-022).
- **Validación**: `descripcion` no vacía, `fechaNecesidad` presente y válida,
  `urgencia` obligatoria (FR-002, FR-003, FR-004, FR-022). Genera `id` nuevo
  y `estado: "Pendiente"`.

### `updateTask(tareas, id, cambios)`

- **Input**: `tareas` (`Array<Tarea>`, la colección completa donde buscar),
  `id` de una tarea existente, `cambios` parcial con cualquier campo
  editable (`descripcion`, `fechaNecesidad`, `urgencia`, `observaciones`,
  `tiempoEstimado`) (FR-013..FR-017).
- **Output**: `{ ok: true, tarea: Tarea }` o `{ ok: false, error: string }`
  si el resultado deja de cumplir las validaciones obligatorias (FR-022) o si
  `id` no corresponde a ninguna tarea existente.
- **Contrato**: modifica la tarea encontrada en `tareas` in-place (no permite
  cambiar `id` ni `estado`; el estado se cambia exclusivamente vía
  `changeTaskStatus`). El llamador es responsable de persistir con
  `taskStore.saveTasks(tareas)` luego de una llamada exitosa.

### `changeTaskStatus(tareas, id, nuevoEstado)`

- **Input**: `tareas` (`Array<Tarea>`), `id` de tarea existente,
  `nuevoEstado` en `["Pendiente", "En Proceso", "Cumplida"]`.
- **Output**: `{ ok: true, tarea: Tarea }` o `{ ok: false, error: string }`
  si la transición no está permitida (data-model.md § Transiciones) o si
  `id` no corresponde a ninguna tarea existente.
- **Transiciones permitidas**: Pendiente→En Proceso, Pendiente/En
  Proceso→Cumplida, Cumplida/En Proceso→Pendiente (FR-010, FR-011, FR-012).
- **Contrato**: modifica la tarea in-place, igual que `updateTask`.

### `getValidNextStates(estado)`

- **Input**: `estado` actual (`"Pendiente" | "En Proceso" | "Cumplida"`).
- **Output**: `Array<string>` con los estados a los que se puede transicionar
  desde `estado`, según data-model.md § Transiciones. Usada por
  `taskDetailView.js` para mostrar solo los controles de cambio de estado
  válidos.

### `deleteTask(tareas, id)`

- **Input**: `tareas` (`Array<Tarea>`), `id` de tarea existente.
- **Output**: `{ ok: true }` si `id` existe y la tarea se elimina de forma
  definitiva de `tareas` (in-place, FR-018); `{ ok: false, error: string }` si
  `id` no corresponde a ninguna tarea existente.

### `getWelcomeCounts(tareas)`

- **Input**: `Array<Tarea>`.
- **Output**: `{ pendientes: number, enProceso: number, cumplidas: number }`
  (FR-020).

### `getMyDayTasks(tareas, hoyIso)` / `getAllOpenTasks(tareas)` / `getCompletedTasks(tareas)`

- **Input**: `Array<Tarea>` (y, para "mi día", la fecha de hoy en formato
  ISO).
- **Output**: `Array<Tarea>` filtrada y ordenada según data-model.md §
  Reglas de derivación (FR-024, FR-025, FR-026).
- **Contrato**: funciones puras (no leen ni escriben Local Storage
  directamente); son las funciones cubiertas por `tests/unit/taskService.test.js`.

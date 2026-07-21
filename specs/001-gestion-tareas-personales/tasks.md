---

description: "Task list for Gestión de Tareas Personales (misTareas)"
---

# Tasks: Gestión de Tareas Personales (misTareas)

**Input**: Design documents from `/specs/001-gestion-tareas-personales/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/task-service.contract.md, quickstart.md

**Tests**: `plan.md`/`research.md` establecen `node --test` como estrategia de testing para la lógica pura de `js/taskService.js` (research.md §1). Las tareas de test más abajo cubren esa capa; los flujos de UI se validan manualmente vía `quickstart.md` (tarea T024).

**Organization**: Las tareas están agrupadas por historia de usuario (spec.md) para permitir implementación y prueba independiente de cada una.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Puede ejecutarse en paralelo (archivo distinto, sin dependencias pendientes)
- **[Story]**: Historia de usuario a la que pertenece (US1, US2, US3)
- Cada tarea incluye la ruta de archivo exacta

## Path Conventions

Proyecto único (frontend-only, sin backend), según `plan.md § Project Structure`:
`index.html`, `css/styles.css`, `js/*.js`, `js/views/*.js`, `tests/unit/*.test.js` en la raíz del repositorio.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Inicialización del proyecto (sin dependencias externas — Constitución §III)

- [ ] T001 Crear la estructura de carpetas del proyecto (`css/`, `js/`, `js/views/`, `tests/unit/`) según `plan.md § Project Structure`
- [ ] T002 [P] Crear el esqueleto de `index.html` (doctype, meta viewport, link a `css/styles.css`, `<script type="module" src="js/app.js">`)
- [ ] T003 [P] Crear `css/styles.css` con un reset mínimo y layout base mobile-first (Constitución §VIII)

**Checkpoint**: Estructura base creada, la página carga sin errores en el navegador.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Infraestructura compartida que TODAS las historias de usuario necesitan

**⚠️ CRITICAL**: Ninguna historia de usuario puede empezar hasta completar esta fase

- [ ] T004 [P] Implementar `loadTasks()` y `saveTasks(tareas)` en `js/taskStore.js`, leyendo/escribiendo la clave `misTareas.tareas` de Local Storage y devolviendo `[]` si el contenido no es JSON válido (FR-021; data-model.md, research.md §3, contracts/task-service.contract.md)
- [ ] T005 [P] Implementar en `js/taskService.js` los helpers compartidos `validateTaskFields(datos)` (descripción no vacía, fecha de necesidad ISO válida — FR-002, FR-003, FR-022), `getTodayIso()` y `compareIsoDates(a, b)` (research.md §4, §5)
- [ ] T006 Implementar el bootstrap de `js/app.js`: al cargar la página, llama a `taskStore.loadTasks()` y guarda el array de tareas como estado en memoria de la app (sin renderizar todavía; depende de T004)

**Checkpoint**: Base de datos local (Local Storage) y helpers compartidos listos — las historias de usuario pueden comenzar.

---

## Phase 3: User Story 1 - Registrar y consultar una tarea (Priority: P1) 🎯 MVP

**Goal**: Crear una tarea con descripción, fecha de necesidad y urgencia, verla en "Pendientes" y poder abrir su detalle completo.

**Independent Test**: Crear una tarea con datos obligatorios (y opcionalmente observaciones/tiempo estimado), verificar que aparece en la sección "Pendientes" con esos datos y que su detalle los muestra todos.

### Implementation for User Story 1

- [ ] T007 [P] [US1] Implementar `createTask(datos)` en `js/taskService.js`: usa `validateTaskFields`, genera `id` con `crypto.randomUUID()` y fija `estado: "Pendiente"` (FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, FR-022; contracts/task-service.contract.md)
- [ ] T008 [P] [US1] Implementar `renderTaskList(tareas)` en `js/views/taskListView.js`: agrupa por estado y muestra descripción/estado/urgencia/fecha de necesidad de cada tarea (FR-007, FR-008, FR-009, FR-019 parcial, FR-027)
- [ ] T009 [P] [US1] Implementar `showTaskDetail(tarea)` (solo lectura) en `js/views/taskDetailView.js`, mostrando todos los campos incluyendo observaciones y tiempo estimado si existen (FR-019)
- [ ] T010 [US1] En `js/app.js`, conectar el formulario de "nueva tarea": al enviar, llamar a `taskService.createTask`, guardar con `taskStore.saveTasks` si es válido, o mostrar el mensaje de error de `validateTaskFields` si falla (FR-022; depende de T007, T008)
- [ ] T011 [US1] En `js/app.js`, conectar la selección de una tarea desde el listado para abrir `taskDetailView.showTaskDetail` (depende de T009, T010)
- [ ] T012 [P] [US1] Escribir pruebas unitarias de `createTask`/`validateTaskFields` en `tests/unit/taskService.test.js` (caso válido, sin descripción, sin fecha de necesidad, con/sin campos opcionales)

**Checkpoint**: User Story 1 funcional y probable de forma independiente (crear y consultar una tarea).

---

## Phase 4: User Story 2 - Organizar el día con vistas y contadores (Priority: P2)

**Goal**: Pantalla de bienvenida con "Ver mi día", "Ver Todas las Tareas", "Ver Cumplidas" y contadores por estado.

**Independent Test**: Con un conjunto de tareas ya creadas (US1) en distintos estados/fechas, verificar que la pantalla de bienvenida muestra título/fecha/accesos, y que cada acceso filtra y ordena correctamente, sin necesidad de editar/eliminar tareas.

### Implementation for User Story 2

- [ ] T013 [US2] Implementar en `js/taskService.js` las funciones `getMyDayTasks(tareas, hoyIso)`, `getAllOpenTasks(tareas)`, `getCompletedTasks(tareas)` y `getWelcomeCounts(tareas)`, con el agrupamiento, orden por urgencia, desempate por fecha de necesidad y orden de "Ver Cumplidas" definidos en data-model.md § Reglas de derivación (FR-020, FR-024, FR-025, FR-026; spec.md § Clarifications)
- [ ] T014 [P] [US2] Implementar `js/views/welcomeView.js`: título "Tus tareas del día", fecha actual, los tres accesos y los contadores por estado (FR-023; depende de T013 para los contadores)
- [ ] T015 [P] [US2] Extender `js/views/taskListView.js` para renderizar cada uno de los tres listados nombrados, mostrando únicamente descripción/estado/urgencia/fecha de necesidad (FR-027; depende de T013)
- [ ] T016 [US2] En `js/app.js`, conectar la navegación entre la pantalla de bienvenida y cada listado, y recalcular los contadores tras cualquier alta/baja/cambio de tarea (FR-020; depende de T014, T015)
- [ ] T017 [P] [US2] Escribir pruebas unitarias de `getMyDayTasks`/`getAllOpenTasks`/`getCompletedTasks`/`getWelcomeCounts` en `tests/unit/taskService.test.js` (desempate por fecha de necesidad, orden de "Ver Cumplidas", conteos)

**Checkpoint**: User Stories 1 y 2 funcionando juntas de forma independiente.

---

## Phase 5: User Story 3 - Editar el ciclo de vida de una tarea (Priority: P3)

**Goal**: Editar cualquier campo de una tarea existente, cambiar su estado (incluyendo reabrirla) y eliminarla.

**Independent Test**: Con al menos una tarea ya creada (US1), editar sus campos, avanzar/retroceder su estado entre Pendiente/En Proceso/Cumplida, y eliminarla — todo desde el detalle, sin depender de las vistas de US2.

### Implementation for User Story 3

- [ ] T018 [P] [US3] Implementar `updateTask(id, cambios)`, `changeTaskStatus(id, nuevoEstado)` y `deleteTask(id)` en `js/taskService.js`, reutilizando `validateTaskFields` en `updateTask`, validando las transiciones de estado permitidas de data-model.md § Transiciones, y devolviendo `{ ok: false, error: string }` en las tres cuando `id` no corresponde a ninguna tarea existente (FR-010, FR-011, FR-012, FR-013, FR-014, FR-015, FR-016, FR-017, FR-018, FR-022; contracts/task-service.contract.md)
- [ ] T019 [P] [US3] Extender `js/views/taskDetailView.js` a modo editable: campos editables, controles de cambio de estado (incluyendo reabrir) y botón de eliminar (FR-028)
- [ ] T020 [US3] En `js/app.js`, conectar guardar edición, cambiar estado y eliminar desde `taskDetailView`, persistiendo con `taskStore.saveTasks` y refrescando la vista activa y los contadores (depende de T018, T019)
- [ ] T021 [P] [US3] Escribir pruebas unitarias de `updateTask`/`changeTaskStatus`/`deleteTask` en `tests/unit/taskService.test.js` (transiciones válidas e inválidas, validación al editar, eliminación)

**Checkpoint**: Las tres historias de usuario funcionando de forma independiente y en conjunto.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Mejoras que afectan a más de una historia de usuario

- [ ] T022 [P] Afinar estilos responsive en `css/styles.css` para pantalla de bienvenida, listados y modal de detalle a partir de 360px de ancho (Constitución §VIII)
- [ ] T023 [P] Agregar mensaje de estado vacío cuando una sección/listado no tiene tareas, en `js/views/taskListView.js` (spec.md § Edge Cases)
- [ ] T024 Ejecutar la validación manual completa de `quickstart.md` (las 3 historias de usuario, persistencia entre sesiones, y compatibilidad a 360px) y corregir lo que falle
- [ ] T025 [P] Pasada de limpieza: confirmar que los nombres de función coinciden con AGENTS.md (`createTask`, `updateTask`, `deleteTask`, `changeTaskStatus`, `loadTasks`, `saveTasks`) y eliminar código muerto en `js/`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Sin dependencias — puede iniciar de inmediato
- **Foundational (Phase 2)**: Depende de Setup — BLOQUEA todas las historias de usuario
- **User Stories (Phase 3-5)**: Todas dependen de Foundational
  - Pueden avanzar en paralelo, o secuencialmente en orden de prioridad (P1 → P2 → P3)
- **Polish (Phase 6)**: Depende de que las historias que se quieran entregar estén completas

### User Story Dependencies

- **User Story 1 (P1)**: Puede iniciar tras Foundational — sin dependencias de otras historias
- **User Story 2 (P2)**: Puede iniciar tras Foundational — reutiliza `taskService.js`/`taskListView.js` de US1 pero es probable de forma independiente con datos ya creados
- **User Story 3 (P3)**: Puede iniciar tras Foundational — extiende `taskDetailView.js` de US1 pero es probable de forma independiente

### Within Each User Story

- Funciones de servicio (`taskService.js`) antes del cableado en `js/app.js`
- Vistas (`views/`) pueden desarrollarse en paralelo a las funciones de servicio, ya que ambas se basan en las firmas ya fijadas en `contracts/task-service.contract.md`
- El cableado en `js/app.js` va al final de cada historia, porque integra servicio + vista
- Pruebas unitarias de una historia pueden escribirse en paralelo al resto, en su propio archivo

### Parallel Opportunities

- Setup: T002 y T003 en paralelo
- Foundational: T004 y T005 en paralelo (archivos distintos); T006 depende de T004
- US1: T007, T008, T009 en paralelo; T012 en paralelo con todo lo anterior
- US2: T014, T015, T017 en paralelo (todos dependen de T013 ya completado)
- US3: T018, T019, T021 en paralelo
- Polish: T022, T023, T025 en paralelo; T024 al final, depende de todo

---

## Parallel Example: User Story 1

```bash
# Estas tres tareas tocan archivos distintos y no dependen entre sí:
Task: "Implementar createTask(datos) en js/taskService.js"
Task: "Implementar renderTaskList(tareas) en js/views/taskListView.js"
Task: "Implementar showTaskDetail(tarea) en js/views/taskDetailView.js"

# Puede escribirse en paralelo a las anteriores:
Task: "Pruebas unitarias de createTask/validateTaskFields en tests/unit/taskService.test.js"
```

---

## Implementation Strategy

### MVP First (User Story 1 solamente)

1. Completar Phase 1: Setup
2. Completar Phase 2: Foundational (bloqueante)
3. Completar Phase 3: User Story 1
4. **Validar**: correr `node --test tests/unit` y la sección "US1" de `quickstart.md`
5. Ya hay una app usable: crear y ver tareas, persistidas en Local Storage

### Incremental Delivery

1. Setup + Foundational → base lista
2. Agregar US1 → validar independientemente → MVP usable
3. Agregar US2 → validar independientemente → pantalla de bienvenida y vistas completas
4. Agregar US3 → validar independientemente → ciclo de vida completo (editar/estado/eliminar)
5. Polish → estilos responsive finales, estados vacíos, limpieza y validación end-to-end

---

## Notes

- [P] = archivos distintos, sin dependencias pendientes entre sí
- [Story] mapea cada tarea a su historia de usuario para trazabilidad
- Cada historia debe quedar completable y probable de forma independiente
- Commitear después de cada tarea o grupo lógico de tareas
- Detenerse en cada checkpoint para validar la historia de forma independiente
- Evitar: tareas vagas, conflictos de archivo simultáneos, dependencias entre historias que rompan su independencia

# Implementation Plan: Gestión de Tareas Personales (misTareas)

**Branch**: `001-gestion-tareas-personales` | **Date**: 2026-07-20 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-gestion-tareas-personales/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Aplicación web personal de gestión de tareas (misTareas): crear, editar,
cambiar estado y eliminar tareas clasificadas por urgencia y fecha de
necesidad, con una pantalla de bienvenida con tres vistas filtradas/
ordenadas ("Ver mi día", "Ver Todas las Tareas", "Ver Cumplidas") y
contadores por estado. Enfoque técnico: HTML5 + CSS3 + JavaScript Vanilla,
sin backend ni frameworks, con persistencia íntegra en Local Storage del
navegador (ver `research.md` para las decisiones de diseño resueltas).

## Technical Context

**Language/Version**: JavaScript ES2020+ (vanilla, sin transpilación) sobre HTML5 y CSS3

**Primary Dependencies**: Ninguna (sin frameworks ni librerías externas; solo APIs nativas del navegador)

**Storage**: Local Storage del navegador (un array JSON bajo una única clave — ver research.md §3)

**Testing**: `node --test` (test runner nativo de Node.js, cero dependencias) para lógica de negocio pura + validación manual guiada por `quickstart.md` para flujos de UI

**Target Platform**: Navegador web moderno, Desktop y Mobile (sin instalación, sin conexión a internet requerida)

**Project Type**: Aplicación web de una sola página (frontend-only, sin backend)

**Performance Goals**: Operaciones percibidas como inmediatas por el usuario (creación, edición, cambio de estado, cambio de vista); sin métrica dura adicional dado el bajo volumen de datos esperado (uso personal)

**Constraints**: Sin backend, sin APIs externas, sin base de datos, sin servicios cloud; debe funcionar 100% en local y offline; compatible con Desktop y Mobile

**Scale/Scope**: Un único usuario por instalación; volumen bajo de tareas (decenas a un par de cientos); 3 vistas de listado + 1 pantalla de bienvenida + 1 modal de detalle/edición

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio (constitution.md) | Evaluación | Estado |
|---|---|---|
| I. Simplicidad ante todo | Estructura de un solo proyecto frontend, sin capas ni abstracciones adicionales a las necesarias para separar datos/vistas | PASS |
| II. Alcance estrictamente acotado al PRD | El plan cubre únicamente las historias de usuario y FR-001..FR-028 de spec.md; nada de lo declarado fuera de alcance se incluye | PASS |
| III. Stack tecnológico fijo y minimalista | HTML5 + CSS3 + JS Vanilla + Local Storage; cero dependencias externas (ver research.md) | PASS |
| IV. Modelo de negocio inmutable | Estados (Pendiente/En Proceso/Cumplida) y urgencias (Baja/Media/Alta) del data model coinciden exactamente con la constitución | PASS |
| V. Integridad de datos y validación | data-model.md define descripción y fecha de necesidad como obligatorias, validadas antes de guardar (FR-002, FR-003, FR-022) | PASS |
| VI. Persistencia confiable | Persistencia vía Local Storage bajo una sola clave, cargada al iniciar la app (FR-021) | PASS |
| VII. Calidad de código legible y mantenible | Estructura de módulos con nombres descriptivos (createTask, updateTask, deleteTask, changeTaskStatus, loadTasks, saveTasks) definida en Project Structure | PASS |
| VIII. Compatibilidad multiplataforma | CSS responsive y controles nativos (`<input type="date">`) funcionan en Desktop y Mobile sin librerías adicionales | PASS |

Sin violaciones. No se requiere completar `Complexity Tracking`.

**Post-Phase 1 re-check**: `data-model.md`, `contracts/task-service.contract.md`
y `quickstart.md` no introducen ninguna dependencia, entidad, estado o
capa adicional a los evaluados arriba. Todos los principios se mantienen
en PASS.

## Project Structure

### Documentation (this feature)

```text
specs/001-gestion-tareas-personales/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
index.html                   # Punto de entrada único de la app (pantalla de bienvenida + contenedor de vistas)

css/
└── styles.css                # Estilos responsive (Desktop y Mobile)

js/
├── app.js                     # Bootstrap: conecta storage, servicio y vistas al cargar la página
├── taskStore.js                # loadTasks(), saveTasks() — única capa que toca Local Storage
├── taskService.js               # createTask, updateTask, deleteTask, changeTaskStatus, validaciones y ordenamiento
└── views/
    ├── welcomeView.js           # Pantalla de bienvenida: título, fecha, accesos, contadores
    ├── taskListView.js          # Render de "Ver mi día" / "Ver Todas las Tareas" / "Ver Cumplidas"
    └── taskDetailView.js        # Modal de detalle/edición/eliminación de una tarea

tests/
└── unit/
    └── taskService.test.js     # Pruebas con node --test sobre validaciones, transiciones y ordenamiento
```

**Structure Decision**: Proyecto único, sin separación backend/frontend (no
hay backend). `taskStore.js` es la única capa que lee/escribe Local Storage;
`taskService.js` concentra las reglas de negocio (validación, transiciones de
estado, ordenamiento) y es la única capa cubierta por pruebas automatizadas,
dado que las vistas (`views/`) se validan manualmente vía `quickstart.md`
conforme a la decisión de testing en `research.md` §1.

## Complexity Tracking

*No aplica: el Constitution Check no registró violaciones.*

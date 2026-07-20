<!--
Sync Impact Report
- Version change: TEMPLATE → 1.0.0 (initial ratification)
- Modified principles: N/A (first concrete version; template placeholders replaced)
- Added sections:
  - I. Simplicidad ante todo
  - II. Alcance estrictamente acotado al PRD
  - III. Stack tecnológico fijo y minimalista
  - IV. Modelo de negocio inmutable
  - V. Integridad de datos y validación
  - VI. Persistencia confiable
  - VII. Calidad de código legible y mantenible
  - VIII. Compatibilidad multiplataforma
  - Definición de Terminado (Definition of Done)
  - Governance
- Removed sections: none (template had no concrete content yet)
- Templates requiring updates:
  - ✅ .specify/templates/plan-template.md (generic "Constitution Check" gate, no principle-specific text to sync)
  - ✅ .specify/templates/spec-template.md (no constitution-specific references)
  - ✅ .specify/templates/tasks-template.md (no constitution-specific references)
  - ✅ .specify/templates/checklist-template.md (no constitution-specific references)
- Follow-up TODOs: none
-->

# misTareas Constitution

Aplicación personal de gestión de tareas. Este documento fija los principios no
negociables que gobiernan cualquier decisión de diseño, alcance o implementación
del proyecto.

## Core Principles

### I. Simplicidad ante todo

Ante varias alternativas válidas, se elige siempre la solución más simple que
cumpla el PRD. No se sobre-ingenieriza, no se anticipan funcionalidades futuras
y no se crean abstracciones o estructuras pensadas para múltiples usuarios
cuando la aplicación es de un solo usuario.

**Rationale**: Es una aplicación personal de alcance acotado; la complejidad
añadida sin necesidad concreta incrementa el costo de mantenimiento sin
aportar valor al PRD.

### II. Alcance estrictamente acotado al PRD

Solo se implementa lo definido en el PRD: crear, modificar y eliminar tareas;
gestionar estado, urgencia, fecha de necesidad, observaciones y tiempo estimado.
Queda explícitamente fuera de alcance, y no debe implementarse bajo ninguna
circunstancia: usuarios, login/autenticación, roles o permisos, trabajo
colaborativo, asignación o compartición de tareas, comentarios, notificaciones,
recordatorios, integraciones externas, sincronización entre dispositivos,
reportes avanzados, dashboards de productividad, calendarios, inteligencia
artificial, automatizaciones, gestión de proyectos y subtareas. Si una
funcionalidad no está definida en el PRD, no debe implementarse.

**Rationale**: Fijar límites explícitos evita el scope creep típico de
herramientas de productividad y mantiene la aplicación mantenible por una sola
persona.

### III. Stack tecnológico fijo y minimalista

El frontend se implementa únicamente con HTML5, CSS3 y JavaScript Vanilla. La
persistencia es exclusivamente Local Storage del navegador. Está prohibido el
uso de backend, APIs, bases de datos, frameworks complejos, servicios cloud o
cualquier dependencia externa innecesaria. La aplicación debe funcionar al
100% de forma local.

**Rationale**: Un stack mínimo sin dependencias externas garantiza que la
aplicación siga funcionando indefinidamente sin mantenimiento de
infraestructura ni riesgo de romperse por cambios de terceros.

### IV. Modelo de negocio inmutable

Los estados de una tarea son únicamente: Pendiente, En Proceso, Cumplida. Las
urgencias son únicamente: Baja, Media, Alta. No se agregan estados ni niveles
de urgencia adicionales sin antes actualizar esta constitución y el PRD.

**Rationale**: Un modelo de datos fijo y pequeño simplifica la UI, la
validación y la persistencia, y evita la proliferación de casos especiales.

### V. Integridad de datos y validación

Toda tarea requiere obligatoriamente descripción, fecha de necesidad y
urgencia. Observaciones y tiempo estimado de resolución son opcionales. Todos
los campos de una tarea pueden modificarse en cualquier momento. Si falla una
validación obligatoria, la tarea no se guarda, se informa claramente al
usuario el motivo, y la aplicación permanece operativa sin romper ni perder
datos existentes.

**Rationale**: La validación mínima obligatoria protege la consistencia de los
datos sin imponer fricción sobre los campos opcionales.

### VI. Persistencia confiable

La información debe permanecer disponible después de recargar la página,
cerrar el navegador y volver a abrirlo, usando Local Storage como única
fuente de verdad.

**Rationale**: Es el único requisito de "sesión" de una app sin backend; sin
persistencia confiable la aplicación no cumple su propósito básico.

### VII. Calidad de código legible y mantenible

Se usan nombres descriptivos (por ejemplo: `createTask`, `updateTask`,
`deleteTask`, `changeTaskStatus`, `loadTasks`, `saveTasks`). Cada función tiene
una sola responsabilidad, es corta y evita anidamientos innecesarios. No se
duplica lógica ni se deja código muerto. Se prioriza la legibilidad sobre la
complejidad.

**Rationale**: Al ser mantenido probablemente por una sola persona (o con
asistencia de IA), el código debe ser fácil de entender y modificar sin
contexto adicional.

### VIII. Compatibilidad multiplataforma

Toda funcionalidad debe funcionar correctamente tanto en Desktop como en
Mobile.

**Rationale**: El uso personal de la aplicación ocurre indistintamente desde
distintos dispositivos; una funcionalidad que solo funciona en un tipo de
dispositivo no cumple el PRD.

## Definición de Terminado (Definition of Done)

Una funcionalidad se considera terminada cuando:

- Cumple el PRD y sus criterios de aceptación.
- No genera errores.
- Persiste correctamente la información en Local Storage.
- Funciona en Desktop y Mobile.
- Mantiene la simplicidad general del proyecto.

## Governance

Esta constitución prevalece sobre cualquier otra práctica, plantilla o
preferencia de implementación dentro del proyecto. Toda especificación, plan
o tarea generada por Spec Kit debe verificar cumplimiento de estos principios
antes de avanzar de fase.

**Enmiendas**: Cualquier cambio a los principios, al modelo de estados/
urgencias o al stack tecnológico requiere actualizar explícitamente este
documento (incrementando la versión según semver) y, si corresponde, el PRD.
No se permite implementar cambios de alcance o de modelo de datos sin que
esta constitución los refleje primero.

**Versionado**: MAJOR para eliminaciones o redefiniciones incompatibles de
principios; MINOR para agregar o expandir materialmente un principio o
sección; PATCH para aclaraciones y correcciones de redacción sin cambio de
significado.

**Cumplimiento**: Toda revisión de código o de diseño debe verificar que la
funcionalidad respeta el alcance del PRD (Principio II), el stack permitido
(Principio III) y el modelo de negocio fijo (Principio IV). Cualquier
complejidad adicional debe justificarse explícitamente o ser rechazada en
favor de la alternativa más simple (Principio I).

**Version**: 1.0.0 | **Ratified**: 2026-07-20 | **Last Amended**: 2026-07-20

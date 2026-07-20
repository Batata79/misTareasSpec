# Research: Gestión de Tareas Personales (misTareas)

**Feature**: [spec.md](./spec.md) | **Date**: 2026-07-20

Este documento resuelve los puntos marcados como `NEEDS CLARIFICATION` en el
Technical Context de `plan.md`. Todas las decisiones están acotadas por
`.specify/memory/constitution.md`: sin backend, sin APIs, sin bases de
datos, sin frameworks, sin dependencias innecesarias, persistencia
exclusiva en Local Storage.

## 1. Estrategia de testing

**Decision**: Usar el test runner nativo de Node.js (`node --test`, disponible
desde Node 18+) para pruebas unitarias de la lógica pura (validaciones,
ordenamiento, transiciones de estado), y una validación manual guiada
(`quickstart.md`) sobre el navegador para los flujos de UI e integración con
Local Storage.

**Rationale**: La constitución prohíbe "dependencias innecesarias" y
"frameworks complejos". `node --test` viene incluido en Node.js sin instalar
ningún paquete, por lo que permite tener pruebas automatizadas de la lógica
de negocio (por ejemplo, `changeTaskStatus`, el ordenamiento de "Ver mi día")
sin violar el stack minimalista. Las pruebas de interacción real con el DOM
y Local Storage del navegador se validan manualmente porque agregar un
framework de testing de UI (Jest+jsdom, Playwright, etc.) sería una
dependencia no justificada para una app personal de este tamaño.

**Alternatives considered**:
- Jest / Vitest: rechazado, requiere instalar dependencias npm adicionales
  sin necesidad real para el tamaño del proyecto.
- Sin ninguna prueba automatizada: rechazado, dificulta detectar
  regresiones en reglas de negocio (validaciones, transiciones de estado,
  ordenamiento) que son las partes con más lógica no trivial.

## 2. Identidad de la tarea (id interno)

**Decision**: Cada tarea recibe un `id` interno generado con
`crypto.randomUUID()` (API nativa del navegador) al crearse. El `id` nunca se
muestra al usuario; solo se usa internamente para localizar la tarea al
editar, cambiar estado o eliminar.

**Rationale**: El PRD no exige unicidad de descripción, por lo que dos tareas
pueden tener el mismo texto. Sin un identificador estable, operaciones de
editar/eliminar sobre listados filtrados y reordenados serían ambiguas.
`crypto.randomUUID()` no requiere ninguna librería externa.

**Alternatives considered**:
- Índice de array como id: rechazado, se rompe al eliminar/reordenar tareas.
- Librería de generación de UUID (uuid npm package): rechazada, dependencia
  innecesaria cuando el navegador ya expone `crypto.randomUUID()`.

## 3. Esquema de persistencia en Local Storage

**Decision**: Persistir todas las tareas como un único array JSON bajo una
sola clave de Local Storage (por ejemplo, `misTareas.tareas`), serializado
con `JSON.stringify`/`JSON.parse`. Sin envoltorio de versión de esquema ni
metadatos adicionales.

**Rationale**: Es la representación más simple que cumple FR-021
(persistencia entre sesiones). Agregar versionado de esquema sería
anticipar una necesidad de migración futura no solicitada, lo cual viola el
principio de simplicidad de la constitución.

**Alternatives considered**:
- Una clave de Local Storage por tarea: rechazada, complica listar y
  recorrer todas las tareas sin aportar valor para el volumen de datos
  esperado (uso personal).
- Envoltorio con versión de esquema: rechazado por sobre-ingeniería (YAGNI).

## 4. Formato de fecha de necesidad

**Decision**: Usar el tipo nativo `<input type="date">` y almacenar la fecha
como string ISO `YYYY-MM-DD`.

**Rationale**: Permite comparar y ordenar fechas con comparación de strings
sin ninguna librería de fechas, y da un selector de fecha accesible de forma
nativa en Desktop y Mobile (cumple compatibilidad multiplataforma sin
dependencias).

**Alternatives considered**:
- Librerías de manejo de fechas (date-fns, dayjs): rechazadas, innecesarias
  para comparar fechas ISO como strings o `Date` nativos.

## 5. Determinación de "fecha actual" para "Ver mi día"

**Decision**: Usar la fecha local del dispositivo del usuario (`new Date()`
del navegador) truncada a `YYYY-MM-DD`, sin conversión de zona horaria.

**Rationale**: La app es de un solo usuario y un solo dispositivo por sesión
(sin sincronización, fuera de alcance); la fecha del dispositivo es siempre
la referencia correcta para "hoy".

**Alternatives considered**: Ninguna evaluada — no hay ambigüedad real dado
el alcance de un único dispositivo.

## Resumen de Technical Context resuelto

| Aspecto | Resolución |
|---|---|
| Testing | `node --test` (unitario, cero dependencias) + validación manual guiada en navegador |
| Identidad de tarea | `crypto.randomUUID()` |
| Persistencia | Un array JSON bajo una clave de Local Storage |
| Fecha de necesidad | `<input type="date">`, string ISO `YYYY-MM-DD` |
| "Fecha actual" | Fecha local del dispositivo del usuario |

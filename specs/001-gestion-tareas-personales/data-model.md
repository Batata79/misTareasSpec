# Data Model: Gestión de Tareas Personales (misTareas)

**Feature**: [spec.md](./spec.md) | **Research**: [research.md](./research.md)

## Entidad: Tarea

Representa un pendiente personal del usuario (spec.md § Key Entities).

| Campo | Tipo | Obligatorio | Descripción | Regla de validación |
|---|---|---|---|---|
| `id` | string (UUID) | Sí (generado por el sistema) | Identificador interno estable, nunca mostrado al usuario | Generado con `crypto.randomUUID()` al crear la tarea (research.md §2); inmutable |
| `descripcion` | string | Sí | Texto que describe la tarea | No vacía tras recortar espacios (FR-002, FR-022) |
| `fechaNecesidad` | string (`YYYY-MM-DD`) | Sí | Fecha en la que la tarea es necesaria | Debe ser una fecha ISO válida (FR-003, FR-022); sin restricción de rango (spec.md § Assumptions) |
| `urgencia` | enum: `"Baja"` \| `"Media"` \| `"Alta"` | Sí | Nivel de urgencia | Debe ser exactamente uno de los 3 valores (FR-004; Constitución §IV) |
| `estado` | enum: `"Pendiente"` \| `"En Proceso"` \| `"Cumplida"` | Sí (por defecto `"Pendiente"` al crear) | Estado actual de la tarea | Debe ser exactamente uno de los 3 valores (Constitución §IV) |
| `observaciones` | string | No | Notas adicionales libres | Puede ser cadena vacía u omitirse (FR-005) |
| `tiempoEstimado` | string | No | Tiempo estimado de resolución, texto libre | Puede ser cadena vacía u omitirse (FR-006; research.md §4 no aplica formato) |

### Transiciones de estado válidas

```text
Pendiente   --(FR-010)--> En Proceso
Pendiente   --(FR-011)--> Cumplida
En Proceso  --(FR-011)--> Cumplida
En Proceso  --(FR-012)--> Pendiente
Cumplida    --(FR-012)--> Pendiente
```

No existe una transición directa documentada de `Cumplida` a `En Proceso`;
reabrir siempre devuelve la tarea a `Pendiente` (FR-012, coherente con
PRD-001 v.3 RF-12).

### Invariantes

- Toda tarea persistida MUST tener `descripcion` no vacía, `fechaNecesidad`
  válida y `urgencia` en el conjunto permitido (FR-022).
- `estado` MUST estar siempre en el conjunto permitido; no se agregan
  estados adicionales (Constitución §IV).
- `id` MUST ser único dentro de la colección de tareas.

## Colección: Tareas

**Persistencia** (research.md §3): un único array de objetos `Tarea`
serializado en JSON bajo la clave de Local Storage `misTareas.tareas`.

```json
[
  {
    "id": "3fa1...",
    "descripcion": "Pagar factura de luz",
    "fechaNecesidad": "2026-07-22",
    "urgencia": "Alta",
    "estado": "Pendiente",
    "observaciones": "",
    "tiempoEstimado": "10 minutos"
  }
]
```

### Reglas de derivación (no persistidas)

Estos valores se calculan a partir de la colección de tareas y no se
almacenan:

- **Contadores por estado** (FR-020): cantidad de tareas con
  `estado === "Pendiente"`, `"En Proceso"` y `"Cumplida"` respectivamente.
- **"Ver mi día"** (FR-024): tareas con `estado` en
  `["Pendiente", "En Proceso"]` y `fechaNecesidad === hoy`, agrupadas por
  `estado` (Pendiente antes que En Proceso) y ordenadas dentro de cada grupo
  por `urgencia` (Alta→Media→Baja) y, a igual urgencia, por
  `fechaNecesidad` ascendente (más próxima primero).
- **"Ver Todas las Tareas"** (FR-025): igual criterio que "Ver mi día" pero
  sin filtrar por `fechaNecesidad`.
- **"Ver Cumplidas"** (FR-026): tareas con `estado === "Cumplida"`,
  ordenadas por `fechaNecesidad` descendente (más reciente primero).

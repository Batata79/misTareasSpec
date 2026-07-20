# Feature Specification: Gestión de Tareas Personales (misTareas)

**Feature Branch**: `001-gestion-tareas-personales`

**Created**: 2026-07-20

**Status**: Draft

**Input**: User description: "Implementar la aplicación misTareas según el PRD-001 v.3: un gestor personal de tareas que permite crear, modificar, eliminar y cambiar el estado de tareas (Pendiente, En Proceso, Cumplida), clasificarlas por urgencia (Baja, Media, Alta), asignarles fecha de necesidad, registrar observaciones y tiempo estimado de resolución de forma opcional, y persistir todo en Local Storage. Incluye una pantalla de bienvenida con 'Ver mi día', 'Ver Todas las Tareas' y 'Ver Cumplidas', contadores por estado, y validación de campos obligatorios (descripción y fecha de necesidad)."

## Clarifications

### Session 2026-07-20

- Q: Dentro de "Ver mi día" / "Ver Todas las Tareas", cuando dos tareas
  comparten el mismo estado y la misma urgencia, ¿cuál es el criterio de
  desempate? → A: Por fecha de necesidad (más próxima/antigua primero).
- Q: ¿En qué orden se muestran las tareas en "Ver Cumplidas"? → A: Por
  fecha de necesidad, de la más reciente a la más antigua.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Registrar y consultar una tarea (Priority: P1)

Como usuario, quiero registrar una nueva tarea con su descripción, fecha de
necesidad y urgencia, y verla reflejada de inmediato en el listado
correspondiente, para no depender de otra herramienta para anotar mis
pendientes.

**Why this priority**: Sin la capacidad de crear y ver una tarea no existe
producto: es el valor mínimo indispensable. Toda otra funcionalidad opera
sobre tareas ya creadas.

**Independent Test**: Se puede probar de forma aislada creando una tarea con
descripción, fecha de necesidad y urgencia, y verificando que aparece en la
sección "Pendientes" con esos datos correctos, incluso sin ninguna otra
funcionalidad implementada.

**Acceptance Scenarios**:

1. **Given** el usuario abre la aplicación por primera vez, **When** crea una
   tarea con descripción, fecha de necesidad y urgencia, **Then** la tarea
   aparece en la sección "Pendientes" con esos datos.
2. **Given** el formulario de creación de tarea, **When** el usuario agrega
   observaciones y/o tiempo estimado de resolución de forma opcional,
   **Then** esos datos quedan asociados a la tarea y se muestran en su
   detalle.
3. **Given** el formulario de creación de tarea, **When** el usuario intenta
   guardar sin descripción o sin fecha de necesidad, **Then** el sistema
   rechaza el guardado e informa claramente qué dato falta.
4. **Given** una tarea recién creada, **When** el usuario visualiza su
   detalle, **Then** se muestran todos sus datos: descripción, estado,
   urgencia, fecha de necesidad, observaciones (si existen) y tiempo
   estimado (si existe).

---

### User Story 2 - Organizar el día con vistas y contadores (Priority: P2)

Como usuario, quiero abrir la aplicación y ver de inmediato una pantalla de
bienvenida con accesos a "Ver mi día", "Ver Todas las Tareas" y "Ver
Cumplidas", junto con la cantidad de tareas en cada estado, para decidir
rápidamente en qué enfocarme.

**Why this priority**: Una vez que las tareas pueden crearse (US1), el valor
diferencial de la aplicación frente a una simple lista es la organización
diaria: saber qué hacer hoy y de un vistazo cuánto queda pendiente.

**Independent Test**: Con un conjunto de tareas ya creadas en distintos
estados y fechas, se puede verificar de forma aislada que la pantalla de
bienvenida muestra el título, la fecha actual, los tres accesos, y que cada
uno filtra y ordena correctamente sin necesidad de poder editar o eliminar
tareas.

**Acceptance Scenarios**:

1. **Given** que el usuario abre la aplicación, **When** carga la pantalla
   inicial, **Then** se muestra el título "Tus tareas del día", la fecha
   actual y los tres accesos ("Ver mi día", "Ver Todas las Tareas", "Ver
   Cumplidas").
2. **Given** tareas Pendiente o En Proceso con fecha de necesidad igual a
   hoy y otras con fecha distinta, **When** el usuario selecciona "Ver mi
   día", **Then** solo se listan las tareas Pendiente o En Proceso cuya
   fecha de necesidad es la fecha actual, agrupadas por estado (Pendiente
   antes que En Proceso) y, dentro de cada estado, ordenadas por urgencia de
   Alta a Baja.
3. **Given** tareas en distintos estados y fechas, **When** el usuario
   selecciona "Ver Todas las Tareas", **Then** se listan todas las tareas en
   estado Pendiente o En Proceso sin filtrar por fecha, con el mismo
   agrupamiento y orden que "Ver mi día".
4. **Given** tareas en estado Cumplida con distintas fechas de necesidad,
   **When** el usuario selecciona "Ver Cumplidas", **Then** se listan
   únicamente esas tareas, ordenadas de la fecha de necesidad más reciente a
   la más antigua.
5. **Given** cualquiera de los tres listados, **When** el usuario lo
   visualiza, **Then** cada tarea muestra únicamente descripción, estado,
   urgencia y fecha de necesidad.
6. **Given** cualquier cambio en las tareas (alta, edición de estado o
   eliminación), **When** la operación finaliza, **Then** los contadores de
   tareas Pendientes, En Proceso y Cumplidas se actualizan para reflejar el
   estado real.

---

### User Story 3 - Editar el ciclo de vida de una tarea (Priority: P3)

Como usuario, quiero poder modificar cualquier dato de una tarea existente,
cambiar su estado (incluyendo reabrirla) y eliminarla cuando ya no la
necesite, para mantener mi lista de tareas siempre al día.

**Why this priority**: Complementa a US1/US2 permitiendo corregir y depurar
información ya cargada; no es indispensable para el primer uso, pero es
necesaria para un uso sostenido en el tiempo.

**Independent Test**: Con al menos una tarea ya creada (aportada por US1), se
puede verificar de forma aislada que puede editarse cualquier campo, que su
estado puede avanzar y retroceder entre Pendiente/En Proceso/Cumplida, y que
puede eliminarse, sin depender de las vistas de US2.

**Acceptance Scenarios**:

1. **Given** una tarea existente, **When** el usuario selecciona la tarea
   desde un listado, **Then** se abre un detalle con todos sus datos,
   permitiendo edición, cambio de estado y eliminación sin salir de la
   pantalla.
2. **Given** el detalle de una tarea, **When** el usuario modifica
   descripción, fecha de necesidad, urgencia, observaciones o tiempo
   estimado y guarda, **Then** los cambios se reflejan de inmediato en el
   listado correspondiente.
3. **Given** una tarea en estado Pendiente, **When** el usuario la cambia a
   En Proceso, **Then** la tarea pasa a mostrarse en la sección "En
   Proceso".
4. **Given** una tarea en estado Pendiente o En Proceso, **When** el usuario
   la marca como Cumplida, **Then** la tarea pasa a mostrarse en la sección
   "Cumplidas".
5. **Given** una tarea en estado Cumplida o En Proceso, **When** el usuario
   la reabre a Pendiente, **Then** la tarea vuelve a mostrarse en la sección
   "Pendientes".
6. **Given** una tarea existente en cualquier estado, **When** el usuario
   solicita eliminarla, **Then** la tarea desaparece definitivamente del
   sistema y de todos los listados.

---

### Edge Cases

- ¿Qué muestra una sección ("Pendientes", "En Proceso", "Cumplidas") o un
  listado de la pantalla de bienvenida cuando no hay tareas que cumplan el
  filtro? El sistema debe mostrar un estado vacío claro en lugar de una
  sección en blanco o un error.
- ¿Qué ocurre si el usuario intenta guardar una tarea nueva o editada sin
  descripción o sin fecha de necesidad? El sistema no guarda los cambios e
  informa cuál dato obligatorio falta (FR-022).
- ¿Qué ocurre si el usuario recarga la página o cierra y vuelve a abrir el
  navegador? Todas las tareas y sus datos deben seguir disponibles tal como
  quedaron (FR-021).
- ¿Qué ocurre si el usuario elimina la única tarea de una sección? Los
  contadores y listados deben actualizarse inmediatamente para reflejar que
  esa sección queda vacía.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST permitir crear una nueva tarea.
- **FR-002**: El sistema MUST requerir una descripción para crear o guardar
  una tarea.
- **FR-003**: El sistema MUST requerir una fecha de necesidad para crear o
  guardar una tarea.
- **FR-004**: El sistema MUST permitir asignar a cada tarea un nivel de
  urgencia entre exactamente estos tres valores: Baja, Media, Alta.
- **FR-005**: El sistema MUST permitir registrar observaciones de forma
  opcional en una tarea.
- **FR-006**: El sistema MUST permitir registrar un tiempo estimado de
  resolución de forma opcional en una tarea.
- **FR-007**: El sistema MUST mostrar todas las tareas en estado Pendiente
  en una sección identificada como "Pendientes".
- **FR-008**: El sistema MUST mostrar todas las tareas en estado En Proceso
  en una sección identificada como "En Proceso".
- **FR-009**: El sistema MUST mostrar todas las tareas en estado Cumplida en
  una sección identificada como "Cumplidas".
- **FR-010**: El sistema MUST permitir cambiar una tarea en estado Pendiente
  al estado En Proceso.
- **FR-011**: El sistema MUST permitir cambiar una tarea en estado Pendiente
  o En Proceso al estado Cumplida.
- **FR-012**: El sistema MUST permitir reabrir una tarea en estado Cumplida
  o En Proceso, devolviéndola al estado Pendiente.
- **FR-013**: El sistema MUST permitir modificar la descripción de una tarea
  existente en cualquier momento.
- **FR-014**: El sistema MUST permitir modificar la fecha de necesidad de
  una tarea existente en cualquier momento.
- **FR-015**: El sistema MUST permitir modificar la urgencia de una tarea
  existente en cualquier momento.
- **FR-016**: El sistema MUST permitir modificar las observaciones de una
  tarea existente en cualquier momento.
- **FR-017**: El sistema MUST permitir modificar el tiempo estimado de
  resolución de una tarea existente en cualquier momento.
- **FR-018**: El sistema MUST permitir eliminar cualquier tarea existente,
  independientemente de su estado.
- **FR-019**: El sistema MUST mostrar, para cada tarea, su descripción,
  estado, urgencia, fecha de necesidad, observaciones (si existen) y tiempo
  estimado de resolución (si existe).
- **FR-020**: El sistema MUST mostrar la cantidad total de tareas en cada
  estado: Pendientes, En Proceso y Cumplidas.
- **FR-021**: El sistema MUST conservar las tareas registradas y sus datos
  después de recargar la página, cerrar el navegador y volver a abrirlo.
- **FR-022**: El sistema MUST rechazar la creación o el guardado de una
  tarea si falta la descripción o la fecha de necesidad, informando al
  usuario cuál dato obligatorio falta.
- **FR-023**: El sistema MUST mostrar, al iniciar la aplicación, una
  pantalla de bienvenida con el título "Tus tareas del día", la fecha
  actual, y tres accesos: "Ver mi día", "Ver Todas las Tareas" y "Ver
  Cumplidas".
- **FR-024**: El acceso "Ver mi día" MUST mostrar las tareas en estado
  Pendiente o En Proceso cuya fecha de necesidad sea la fecha actual,
  agrupadas por estado (Pendiente antes que En Proceso) y, dentro de cada
  estado, ordenadas por urgencia de Alta a Baja; a igual estado y urgencia,
  ordenadas por fecha de necesidad de la más próxima a la más lejana.
- **FR-025**: El acceso "Ver Todas las Tareas" MUST mostrar todas las tareas
  en estado Pendiente o En Proceso, sin filtrar por fecha de necesidad, con
  el mismo agrupamiento y orden que "Ver mi día" (incluyendo el desempate
  por fecha de necesidad).
- **FR-026**: El acceso "Ver Cumplidas" MUST mostrar todas las tareas en
  estado Cumplida, ordenadas por fecha de necesidad de la más reciente a la
  más antigua.
- **FR-027**: Cada listado ("Ver mi día", "Ver Todas las Tareas", "Ver
  Cumplidas") MUST mostrar de cada tarea únicamente su descripción, estado,
  urgencia y fecha de necesidad.
- **FR-028**: Al seleccionar una tarea desde cualquier listado, el sistema
  MUST mostrar el detalle completo de esa tarea permitiendo su edición,
  cambio de estado y eliminación sin salir de la pantalla.

### Key Entities

- **Tarea**: Representa un pendiente personal del usuario. Atributos:
  descripción (obligatoria), fecha de necesidad (obligatoria), urgencia
  (obligatoria; Baja, Media o Alta), estado (Pendiente, En Proceso o
  Cumplida), observaciones (opcional), tiempo estimado de resolución
  (opcional, texto libre).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Un usuario puede crear una tarea completa (descripción, fecha
  de necesidad y urgencia) en menos de 20 segundos.
- **SC-002**: Un usuario puede modificar cualquier dato de una tarea
  existente en menos de 15 segundos.
- **SC-003**: Un usuario puede cambiar el estado de una tarea en un único
  paso desde el detalle de la tarea.
- **SC-004**: El 100% de las tareas registradas permanece disponible tras
  recargar la página o cerrar y reabrir el navegador.
- **SC-005**: Un usuario puede identificar, sin capacitación previa, cuántas
  tareas tiene pendientes, en proceso y cumplidas con solo abrir la
  aplicación.
- **SC-006**: Un usuario puede encontrar las tareas de hoy (accediendo a
  "Ver mi día") sin necesidad de revisar manualmente la lista completa de
  tareas.

## Assumptions

- La eliminación de una tarea es una acción directa desde el detalle; el
  PRD-001 v.3 no exige un paso de confirmación adicional antes de eliminar
  (a diferencia de una versión previa del PRD), por lo que no se incluye
  como requisito.
- La fecha de necesidad no tiene restricción de rango (puede ser pasada,
  presente o futura); el PRD-001 v.3 no exige un tratamiento visual especial
  para tareas vencidas.
- El tiempo estimado de resolución se registra como texto libre, sin unidad
  ni formato impuesto por el sistema.
- Al no existir más de un usuario por instalación, no se contempla ningún
  mecanismo de identidad, sesión o permisos, conforme al alcance del
  proyecto.

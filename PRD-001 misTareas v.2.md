# PRD-001 v.3: misTareas — Gestor Personal de Tareas

## Contexto y Problema
Necesito organizar mis actividades diarias mediante listas simples de tareas.
Las soluciones existentes suelen incorporar funcionalidades que resultan innecesarias para un uso individual, como gestión de usuarios, colaboración en equipo, sincronización o configuraciones avanzadas.
Quiero una herramienta personal sencilla que permita registrar y administrar tareas de forma rápida y práctica.


## Objetivos
Desarrollar una aplicación personal para la gestión de tareas diarias.
La aplicación debe permitir crear tareas, clasificarlas por nivel de urgencia (Baja, Media o Alta), asignar una fecha de necesidad, visualizarlas según su estado (Pendientes, En Proceso o Cumplidas), modificarlas en cualquier momento, registrar observaciones y tiempo estimado de resolución, así como completar o eliminar tareas.
La herramienta debe facilitar el seguimiento de actividades personales mediante una interfaz simple e intuitiva.


## Requerimientos Funcionales

### RF-01: Crear tarea
El sistema debe permitir crear una nueva tarea.
### RF-02: Registrar descripción
El sistema debe permitir ingresar una descripción obligatoria para la tarea.
### RF-03: Registrar fecha de necesidad
El sistema debe permitir asignar una fecha de necesidad obligatoria para cada tarea.
### RF-04: Asignar urgencia
El sistema debe permitir asignar un nivel de urgencia a cada tarea:
- Baja
- Media
- Alta
### RF-05: Registrar observaciones
El sistema debe permitir agregar observaciones opcionales a una tarea.
### RF-06: Registrar tiempo estimado de resolución
El sistema debe permitir registrar un tiempo estimado de resolución de forma opcional.
### RF-07: Visualizar tareas pendientes
El sistema debe mostrar todas las tareas en estado Pendiente en una sección específica denominada "Pendientes".
### RF-08: Visualizar tareas en proceso
El sistema debe mostrar todas las tareas en estado En Proceso en una sección específica denominada "En Proceso".
### RF-09: Visualizar tareas cumplidas
El sistema debe mostrar todas las tareas en estado Cumplida en una sección específica denominada "Cumplidas".
### RF-10: Cambiar tarea a En Proceso
El sistema debe permitir cambiar una tarea Pendiente al estado En Proceso.
### RF-11: Cambiar tarea a Cumplida
El sistema debe permitir cambiar una tarea Pendiente o En Proceso al estado Cumplida.
### RF-12: Reabrir tarea
El sistema debe permitir cambiar una tarea Cumplida o En Proceso al estado Pendiente.
### RF-13: Modificar descripción
El sistema debe permitir modificar la descripción de una tarea en cualquier momento.
### RF-14: Modificar fecha de necesidad
El sistema debe permitir modificar la fecha de necesidad de una tarea en cualquier momento.
### RF-15: Modificar urgencia
El sistema debe permitir modificar el nivel de urgencia de una tarea en cualquier momento.
### RF-16: Modificar observaciones
El sistema debe permitir modificar las observaciones de una tarea en cualquier momento.
### RF-17: Modificar tiempo estimado de resolución
El sistema debe permitir modificar el tiempo estimado de resolución de una tarea en cualquier momento.
### RF-18: Eliminar tarea
El sistema debe permitir eliminar cualquier tarea independientemente de su estado.
### RF-19: Mostrar información de tarea
El sistema debe mostrar para cada tarea la siguiente información:
- Descripción
- Estado
- Urgencia
- Fecha de necesidad
- Observaciones (si existen)
- Tiempo estimado de resolución (si existe)
### RF-20: Mostrar cantidades por estado
El sistema debe mostrar la cantidad total de tareas:
- Pendientes
- En Proceso
- Cumplidas

### RF-21: Mantener información entre sesiones
El sistema debe conservar las tareas registradas al cerrar y volver a abrir la aplicación.
### RF-22: Validar información obligatoria
El sistema no debe permitir crear tareas sin descripción o sin fecha de necesidad.

### RF-23: Pantalla de bienvenida
El sistema debe mostrar, al iniciar la aplicación, una pantalla de bienvenida con un título ("Tus tareas del día") junto con la fecha actual, y tres accesos:
- "Ver mi día": muestra las tareas en estado Pendiente o En Proceso cuya fecha de necesidad es la fecha actual, ordenadas por Estado y, dentro de cada Estado, por Urgencia (de Alta a Baja).
- "Ver Todas las Tareas": muestra todas las tareas en estado Pendiente o En Proceso, sin filtrar por fecha, ordenadas por Estado y, dentro de cada Estado, por Urgencia (de Alta a Baja).
- "Ver Cumplidas": muestra todas las tareas en estado Cumplida.

Cada listado debe mostrar únicamente Descripción, Estado, Urgencia y Fecha de necesidad. Al seleccionar una tarea del listado, debe abrirse el detalle completo de la tarea en un modal dentro de la misma pantalla, permitiendo su edición, cambio de estado, eliminación y guardado.

## Requerimientos No Funcionales
### RNF-01: Simplicidad
La aplicación debe ser simple e intuitiva para cualquier usuario sin necesidad de capacitación.
### RNF-02: Rendimiento
Las operaciones principales deben ejecutarse de manera inmediata desde la percepción del usuario.
### RNF-03: Independencia
La aplicación debe funcionar sin depender de servicios externos.
### RNF-04: Usabilidad
Las acciones principales deben estar claramente identificadas y ser fáciles de encontrar.
### RNF-05: Compatibilidad
La aplicación debe funcionar correctamente tanto en computadoras como en dispositivos móviles.
### RNF-06: Consistencia Visual
Los elementos visuales deben mantener una apariencia uniforme en toda la aplicación.
### RNF-07: Legibilidad
La información debe presentarse de forma clara y fácilmente interpretable.
### RNF-08: Mantenimiento
La aplicación debe permitir futuras ampliaciones sin requerir rediseños completos.


## Criterios de Aceptación
### AC-01 (RF-01)
Dado un usuario que desea registrar una actividad, cuando crea una tarea válida, entonces la tarea se registra correctamente en el sistema.
### AC-02 (RF-02)
Dado un usuario que crea una tarea, cuando ingresa una descripción válida, entonces la tarea queda registrada con dicha descripción.
### AC-03 (RF-03)
Dado un usuario que crea una tarea, cuando selecciona una fecha de necesidad válida, entonces la tarea queda registrada con dicha fecha.
### AC-04 (RF-04)
Dado un usuario que crea o modifica una tarea, cuando selecciona un nivel de urgencia, entonces la tarea queda clasificada con esa urgencia.
### AC-05 (RF-05)
Dado una tarea existente, cuando el usuario registra observaciones, entonces estas quedan asociadas a la tarea.
### AC-06 (RF-06)
Dado una tarea existente, cuando el usuario registra un tiempo estimado de resolución, entonces dicho valor queda asociado a la tarea.
### AC-07 (RF-07)
Dado que existen tareas pendientes, cuando el usuario visualiza la aplicación, entonces dichas tareas aparecen en la sección "Pendientes".
### AC-08 (RF-08)
Dado que existen tareas en proceso, cuando el usuario visualiza la aplicación, entonces dichas tareas aparecen en la sección "En Proceso".
### AC-09 (RF-09)
Dado que existen tareas cumplidas, cuando el usuario visualiza la aplicación, entonces dichas tareas aparecen en la sección "Cumplidas".
### AC-10 (RF-10)
Dado una tarea pendiente, cuando el usuario la cambia a En Proceso, entonces la tarea aparece en la sección correspondiente.
### AC-11 (RF-11)
Dado una tarea pendiente o en proceso, cuando el usuario la marca como cumplida, entonces la tarea pasa a la sección "Cumplidas".
### AC-12 (RF-12)
Dado una tarea cumplida o en proceso, cuando el usuario decide reabrirla, entonces la tarea vuelve a la sección "Pendientes".
### AC-13 (RF-13)
Dado una tarea existente, cuando el usuario modifica la descripción, entonces la información actualizada se refleja inmediatamente.
### AC-14 (RF-14)
Dado una tarea existente, cuando el usuario modifica la fecha de necesidad, entonces la información actualizada se refleja inmediatamente.
### AC-15 (RF-15)
Dado una tarea existente, cuando el usuario modifica la urgencia, entonces la nueva clasificación se refleja inmediatamente.
### AC-16 (RF-16)
Dado una tarea existente, cuando el usuario modifica las observaciones, entonces la nueva información se refleja inmediatamente.
### AC-17 (RF-17)
Dado una tarea existente, cuando el usuario modifica el tiempo estimado de resolución, entonces la nueva información se refleja inmediatamente.
### AC-18 (RF-18)
Dado una tarea existente, cuando el usuario decide eliminarla, entonces la tarea desaparece definitivamente del sistema.
### AC-19 (RF-19)
Dado una tarea registrada, cuando el usuario la visualiza, entonces se muestran todos los datos disponibles de dicha tarea.
### AC-20 (RF-20)
Dado cualquier cambio en las tareas, cuando la operación finaliza, entonces los contadores de cada estado se actualizan correctamente.
### AC-21 (RF-21)
Dado tareas registradas previamente, cuando el usuario vuelve a abrir la aplicación, entonces las tareas continúan disponibles.
### AC-22 (RF-22)
Dado un usuario que intenta crear una tarea sin descripción o sin fecha de necesidad, cuando confirma la creación, entonces el sistema impide el alta e informa el error.
### AC-23 (RF-23)
Dado un usuario que abre la aplicación, cuando se carga la pantalla de bienvenida, entonces se muestra el título con la fecha actual y los tres accesos ("Ver mi día", "Ver Todas las Tareas", "Ver Cumplidas"), cada uno mostrando el listado correspondiente correctamente filtrado y ordenado.


## Fuera de Alcance
- Gestión de usuarios.
- Inicio de sesión.
- Recuperación de contraseñas.
- Trabajo colaborativo.
- Compartición de tareas.
- Asignación de tareas a terceros.
- Comentarios entre usuarios.
- Notificaciones.
- Recordatorios automáticos.
- Integración con correo electrónico.
- Integración con calendarios.
- Integración con aplicaciones externas.
- Sincronización entre dispositivos.
- Automatizaciones.
- Reportes avanzados.
- Dashboard de productividad.
- Gestión de proyectos.
- Dependencias entre tareas.
- Subtareas.

## Riesgos y Dependencias
### Riesgos
- Eliminación accidental de tareas por parte del usuario.
- Clasificación incorrecta de urgencia por parte del usuario.
- Fechas de necesidad incorrectas o desactualizadas.
- Acumulación de tareas cumplidas que reduzcan la legibilidad de la interfaz.
- Incremento futuro de requerimientos que aumente innecesariamente la complejidad de la solución.
### Dependencias
- Disponibilidad de un entorno donde pueda ejecutarse la aplicación.
- Disponibilidad de un mecanismo que permita conservar la información entre sesiones.
- Correcta interacción del usuario con la interfaz.
- Disponibilidad de una interfaz visual que permita visualizar claramente estados, urgencias y fechas.


## Métricas de Éxito
- El usuario puede crear una tarea completa en menos de 20 segundos.
- El usuario puede modificar cualquier dato de una tarea en menos de 15 segundos.
- El usuario puede cambiar el estado de una tarea en un único paso.
- El usuario puede identificar fácilmente las tareas de alta urgencia.
- El usuario puede identificar fácilmente las tareas pendientes, en proceso y cumplidas.
- Los contadores de tareas reflejan correctamente el estado actual del sistema.
- El 100% de las tareas registradas permanecen disponibles entre sesiones.
- Todas las funcionalidades principales pueden utilizarse sin capacitación ni documentación adicional.
- La aplicación permite gestionar el ciclo completo de una tarea desde su creación hasta su cumplimiento.

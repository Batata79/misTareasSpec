# PRD-001: misTareas v2 — aplicación web personal para gestión de tareas diarias

## Contexto y Problema
El usuario necesita organizar sus actividades diarias mediante listas simples de tareas. Las soluciones existentes en el mercado suelen incorporar funcionalidades innecesarias para uso individual (gestión de usuarios, colaboración en equipo, sincronización, configuraciones avanzadas), lo que agrega complejidad sin aportar valor a un caso de uso personal. Se necesita una herramienta personal, simple, que permita registrar y administrar tareas de forma rápida y práctica, sin fricción.

Personas: un único usuario (uso individual, sin roles ni cuentas) que gestiona sus propias tareas diarias desde un navegador, en escritorio o mobile.

## Objetivos
- Permitir crear tareas de forma rápida.
- Clasificar cada tarea por nivel de urgencia (Baja, Media, Alta).
- Asignar a cada tarea una fecha de necesidad.
- Visualizar las tareas según su estado (Pendiente, En Proceso, Cumplida).
- Modificar cualquier dato de una tarea en cualquier momento.
- Registrar observaciones y tiempo estimado de resolución de forma opcional.
- Completar o eliminar tareas.
- Ofrecer una interfaz simple e intuitiva, usable en escritorio y mobile.

## Requerimientos Funcionales
- RF-01: El sistema debe permitir crear una tarea con descripción, fecha de necesidad y urgencia.
- RF-02: El sistema debe permitir registrar observaciones de forma opcional al crear o editar una tarea.
- RF-03: El sistema debe permitir registrar tiempo estimado de resolución como texto libre, de forma opcional, al crear o editar una tarea.
- RF-04: El sistema debe permitir modificar cualquier dato de una tarea existente (descripción, fecha de necesidad, urgencia, estado, observaciones, tiempo estimado).
- RF-05: El sistema debe permitir cambiar el estado de una tarea entre Pendiente, En Proceso y Cumplida.
- RF-06: El sistema debe permitir eliminar una tarea existente.
- RF-07: El sistema debe pedir confirmación del usuario antes de eliminar una tarea de forma definitiva.
- RF-08: El sistema debe mostrar, al iniciar la aplicación, una pantalla de bienvenida con el título "Tus tareas del día", la fecha actual, y los accesos "Ver mi día", "Ver Todas las Tareas", "Ver Cumplidas" y "Nueva tarea".
- RF-09: El acceso "Nueva tarea" de la bienvenida debe abrir el modal de detalle vacío para crear una tarea nueva.
- RF-10: El acceso "Ver mi día" debe mostrar las tareas en estado Pendiente o En Proceso cuya fecha de necesidad sea la fecha actual, agrupadas por Estado (Pendiente antes que En Proceso) y, dentro de cada Estado, ordenadas por Urgencia de Alta a Baja.
- RF-11: El acceso "Ver Todas las Tareas" debe mostrar todas las tareas en estado Pendiente o En Proceso, sin filtrar por fecha de necesidad, agrupadas por Estado (Pendiente antes que En Proceso) y, dentro de cada Estado, ordenadas por Urgencia de Alta a Baja.
- RF-12: El acceso "Ver Cumplidas" debe mostrar todas las tareas en estado Cumplida, ordenadas por fecha de necesidad de la más reciente a la más antigua.
- RF-13: Cada listado ("Ver mi día", "Ver Todas las Tareas", "Ver Cumplidas") debe mostrar de cada tarea únicamente su Descripción, Estado, Urgencia y Fecha de necesidad.
- RF-14: Al seleccionar una tarea desde cualquier listado, el sistema debe abrir un modal con el detalle completo de esa tarea, permitiendo su edición, cambio de estado, eliminación y guardado sin salir de la pantalla.
- RF-15: El sistema debe resaltar visualmente, en "Ver mi día" y en "Ver Todas las Tareas", toda tarea cuya fecha de necesidad sea anterior a la fecha actual y cuyo estado no sea Cumplida.
- RF-16: El sistema debe rechazar el guardado de una tarea si falta la descripción, la fecha de necesidad o la urgencia, informando al usuario cuál dato falta.
- RF-17: El sistema debe conservar las tareas y sus datos entre recargas de página y cierres del navegador.

## Requerimientos No Funcionales
- RNF-01: La aplicación debe cargar la lista de tareas guardadas en menos de 1 segundo tras abrir la página, en una conexión local sin red.
- RNF-02: La aplicación debe funcionar correctamente en las dos últimas versiones estables de Chrome, Firefox y Safari.
- RNF-03: La interfaz debe ser completamente utilizable (crear, editar, eliminar, cambiar estado) en una pantalla de ancho mínimo de 360 px (mobile).
- RNF-04: La aplicación debe seguir funcionando sin conexión a internet, sin depender de ningún servicio externo.
- RNF-05: La persistencia debe realizarse íntegramente en Local Storage del navegador, sin backend ni servicios cloud.

## Criterios de Aceptación
- AC-01 (RF-01): Dado que el usuario completa descripción, fecha de necesidad y urgencia, cuando confirma la creación, entonces la tarea aparece en la lista con esos datos.
- AC-02 (RF-02): Dado que el usuario deja vacío el campo de observaciones al crear una tarea, cuando confirma la creación, entonces la tarea se guarda sin observaciones y sin error.
- AC-03 (RF-03): Dado que el usuario escribe texto libre en tiempo estimado de resolución, cuando guarda la tarea, entonces ese texto se conserva y se muestra tal cual fue ingresado.
- AC-04 (RF-04): Dado una tarea existente, cuando el usuario modifica cualquiera de sus datos y confirma, entonces la lista refleja los valores actualizados.
- AC-05 (RF-05): Dado una tarea en estado Pendiente, cuando el usuario cambia su estado a En Proceso, entonces la tarea pasa a mostrarse como En Proceso.
- AC-06 (RF-06/RF-07): Dado una tarea existente, cuando el usuario solicita eliminarla, entonces el sistema muestra un diálogo de confirmación y la tarea solo se elimina si el usuario confirma.
- AC-07 (RF-07): Dado el diálogo de confirmación de eliminación abierto, cuando el usuario cancela, entonces la tarea permanece sin cambios en la lista.
- AC-08 (RF-08): Dado que el usuario abre la aplicación, cuando carga la pantalla inicial, entonces se muestra el título "Tus tareas del día", la fecha actual, y los cuatro accesos "Ver mi día", "Ver Todas las Tareas", "Ver Cumplidas" y "Nueva tarea".
- AC-09 (RF-09): Dado que el usuario selecciona "Nueva tarea" en la bienvenida, cuando se abre el modal, entonces el modal se muestra vacío, listo para ingresar una tarea nueva.
- AC-10 (RF-10): Dado tareas Pendiente/En Proceso con fecha de necesidad igual a hoy y otras con fecha distinta, cuando el usuario selecciona "Ver mi día", entonces solo se listan las tareas Pendiente o En Proceso cuya fecha de necesidad es la fecha actual.
- AC-11 (RF-10): Dado el listado de "Ver mi día" con tareas de ambos estados y distintas urgencias, cuando el usuario lo visualiza, entonces se muestran primero todas las tareas Pendiente y luego todas las En Proceso, y dentro de cada grupo de Alta a Baja urgencia.
- AC-12 (RF-11): Dado tareas en distintos estados y con distintas fechas de necesidad, cuando el usuario selecciona "Ver Todas las Tareas", entonces se listan todas las tareas en estado Pendiente o En Proceso sin importar su fecha de necesidad.
- AC-13 (RF-11): Dado el listado de "Ver Todas las Tareas" con tareas de ambos estados y distintas urgencias, cuando el usuario lo visualiza, entonces se muestran primero todas las tareas Pendiente y luego todas las En Proceso, y dentro de cada grupo de Alta a Baja urgencia.
- AC-14 (RF-12): Dado tareas en estado Cumplida con distintas fechas de necesidad, cuando el usuario selecciona "Ver Cumplidas", entonces se listan únicamente las tareas Cumplidas, ordenadas de la fecha de necesidad más reciente a la más antigua.
- AC-15 (RF-12): Dado una tarea en estado Pendiente o En Proceso, cuando el usuario visualiza "Ver Cumplidas", entonces esa tarea NO aparece en el listado.
- AC-16 (RF-13): Dado cualquiera de los tres listados, cuando el usuario lo visualiza, entonces cada tarea muestra únicamente Descripción, Estado, Urgencia y Fecha de necesidad, sin observaciones ni tiempo estimado visibles en el listado.
- AC-17 (RF-14): Dado una tarea visible en cualquier listado, cuando el usuario la selecciona, entonces se abre un modal con el detalle completo de esa tarea, incluyendo observaciones y tiempo estimado.
- AC-18 (RF-14): Dado el modal de detalle abierto sobre una tarea existente, cuando el usuario edita un dato y guarda, entonces los cambios se reflejan en el listado correspondiente al cerrarse el modal.
- AC-19 (RF-14): Dado el modal de detalle abierto sobre una tarea existente, cuando el usuario cambia su estado y guarda, entonces la tarea deja de aparecer en el listado de origen si ya no corresponde a ese filtro, y aparece en el listado correspondiente a su nuevo estado.
- AC-20 (RF-14): Dado el modal de detalle abierto sobre una tarea existente, cuando el usuario solicita eliminarla desde el modal, entonces se aplica la confirmación de eliminación (RF-07) antes de borrarla definitivamente.
- AC-21 (RF-15): Dado una tarea con fecha de necesidad anterior a hoy y estado Pendiente o En Proceso, cuando el usuario ve "Ver mi día" o "Ver Todas las Tareas", entonces esa tarea se muestra con una señal visual de vencida.
- AC-22 (RF-15): Dado una tarea con fecha de necesidad anterior a hoy y estado Cumplida, cuando el usuario ve "Ver Cumplidas", entonces esa tarea NO se muestra con la señal visual de vencida.
- AC-23 (RF-16): Dado que el usuario intenta guardar una tarea sin descripción, cuando confirma, entonces el sistema no guarda la tarea y muestra un mensaje indicando que la descripción es obligatoria.
- AC-24 (RF-16): Dado que el usuario intenta guardar una tarea sin fecha de necesidad, cuando confirma, entonces el sistema no guarda la tarea y muestra un mensaje indicando que la fecha de necesidad es obligatoria.
- AC-25 (RF-16): Dado que el usuario intenta guardar una tarea sin urgencia, cuando confirma, entonces el sistema no guarda la tarea y muestra un mensaje indicando que la urgencia es obligatoria.
- AC-26 (RF-17): Dado tareas creadas previamente, cuando el usuario recarga la página o cierra y vuelve a abrir el navegador, entonces todas las tareas y sus datos siguen presentes.

## Fuera de Alcance
- Usuarios, login o autenticación.
- Roles o permisos.
- Trabajo colaborativo, asignación o compartición de tareas.
- Comentarios.
- Notificaciones o recordatorios.
- Integraciones externas.
- Sincronización entre dispositivos.
- Reportes avanzados o dashboard de productividad.
- Calendarios.
- Inteligencia artificial o automatizaciones.
- Gestión de proyectos o subtareas.
- Backend, APIs, bases de datos o servicios cloud.
- Vista de tablero con columnas simultáneas por estado: se optó por listados separados ("Ver mi día", "Ver Todas las Tareas", "Ver Cumplidas") accedidos desde la pantalla de bienvenida.
- Ordenamiento configurable por el usuario dentro de cada listado: el orden de cada listado (RF-10, RF-11, RF-12) es fijo y no es modificable en esta versión.
- Filtros adicionales sobre los listados (por urgencia, por rango de fechas, búsqueda por texto): no forman parte de esta versión.

## Riesgos y Dependencias
- Riesgo: pérdida de datos si el usuario borra el Local Storage del navegador o navega en modo privado/incógnito → Mitigación: informar esta limitación al usuario; no está en alcance implementar backup o exportación.
- Riesgo: Local Storage tiene límite de almacenamiento (~5-10 MB según navegador) → Mitigación: no relevante para uso personal con volumen bajo de tareas; no se implementa manejo especial.
- Dependencia: disponibilidad de Local Storage en el navegador del usuario (API estándar, soportada en todos los navegadores modernos objetivo de RNF-02).

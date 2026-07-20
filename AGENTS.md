# AGENTS.md — Guardrails de Desarrollo

## Objetivo
Desarrollar la aplicación **misTareas** respetando el alcance funcional definido en el PRD, manteniendo una solución simple, personal y fácil de mantener.

# Alcance del Proyecto
Aplicación personal para gestión de tareas.

Permite:
- Crear tareas.
- Modificar tareas.
- Eliminar tareas.
- Gestionar estados.
- Gestionar urgencias.
- Gestionar fechas de necesidad.
- Registrar observaciones.
- Registrar tiempo estimado de resolución.
- Mantener información entre sesiones.


# Fuera de Alcance
No implementar:
- Usuarios.
- Login o autenticación.
- Roles o permisos.
- Trabajo colaborativo.
- Asignación de tareas.
- Compartir tareas.
- Comentarios.
- Notificaciones.
- Recordatorios.
- Integraciones externas.
- Sincronización entre dispositivos.
- Reportes avanzados.
- Dashboard de productividad.
- Calendarios.
- Inteligencia artificial.
- Automatizaciones.
- Gestión de proyectos.

- Subtareas.
Si una funcionalidad no está definida en el PRD, no debe implementarse.


# Tecnología

## Frontend
- HTML5
- CSS3
- JavaScript Vanilla

## Persistencia
- Local Storage del navegador.

## Restricciones
No utilizar:
- Backend.
- APIs.
- Bases de datos.
- Frameworks complejos.
- Servicios Cloud.
- Dependencias innecesarias.
La aplicación debe funcionar completamente de forma local.

# Modelo de Negocio

## Estados Permitidos
Una tarea sólo puede tener uno de estos estados:
- Pendiente
- En Proceso
- Cumplida
No agregar estados adicionales.

## Urgencias Permitidas
- Baja
- Media
- Alta
No agregar niveles adicionales.


# Reglas Obligatorias

## Creación de Tareas
Toda tarea debe tener:
- Descripción.
- Fecha de necesidad.
- Urgencia.
## Campos Opcionales
- Observaciones.
- Tiempo estimado de resolución.
## Modificación
Todos los datos de una tarea pueden modificarse en cualquier momento.
## Persistencia
La información debe mantenerse disponible después de:
- Recargar la página.
- Cerrar el navegador.
- Volver a abrir la aplicación.

# Qué Hacer
- Mantener el código simple.
- Priorizar legibilidad sobre complejidad.
- Crear funciones con una sola responsabilidad.
- Reutilizar lógica común.
- Validar datos obligatorios.
- Manejar errores de forma controlada.
- Mantener compatibilidad Desktop y Mobile.
- Respetar estrictamente el PRD.


# Qué No Hacer
- No sobre-ingenierizar.
- No anticipar funcionalidades futuras.
- No implementar funcionalidades no solicitadas.
- No duplicar lógica.
- No dejar código muerto.
- No crear estructuras pensadas para múltiples usuarios.
- No agregar dependencias sin necesidad.
- No agregar pantallas o flujos que no aporten valor al PRD.


# Calidad de Código

## Nombres
Utilizar nombres descriptivos.

Ejemplos:
```text
createTask
updateTask
deleteTask
changeTaskStatus
loadTasks
saveTasks
```
Evitar:
```text
x
temp
data1
item
```
## Funciones
- Una responsabilidad por función.
- Funciones cortas y legibles.
- Evitar anidamientos innecesarios.

# Validaciones Mínimas
Antes de guardar una tarea validar:
- Descripción obligatoria.
- Fecha de necesidad obligatoria.
- Urgencia obligatoria.
Si falla una validación:
- No guardar.
- Informar claramente al usuario.
- Mantener la aplicación operativa.

# Definición de Terminado
Una funcionalidad se considera terminada cuando:
- Cumple el PRD.
- Cumple sus criterios de aceptación.
- No genera errores.
- Persiste correctamente la información.
- Funciona en Desktop y Mobile.
- Mantiene la simplicidad del proyecto.

# Regla Principal
Ante varias alternativas válidas, elegir siempre la solución más simple que cumpla el PRD.

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isValidIsoDate(value) {
  if (typeof value !== "string" || !ISO_DATE_RE.test(value)) return false;
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function validateTaskFields(datos) {
  const descripcion = typeof datos?.descripcion === "string" ? datos.descripcion.trim() : "";
  if (!descripcion) {
    return { ok: false, error: "La descripción es obligatoria." };
  }
  if (!isValidIsoDate(datos?.fechaNecesidad)) {
    return { ok: false, error: "La fecha de necesidad es obligatoria." };
  }
  return { ok: true };
}

export function getTodayIso() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function compareIsoDates(a, b) {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

export function createTask(datos) {
  const validacion = validateTaskFields(datos);
  if (!validacion.ok) return validacion;

  const tarea = {
    id: crypto.randomUUID(),
    descripcion: datos.descripcion.trim(),
    fechaNecesidad: datos.fechaNecesidad,
    urgencia: datos.urgencia,
    estado: "Pendiente",
    observaciones: typeof datos.observaciones === "string" ? datos.observaciones.trim() : "",
    tiempoEstimado: typeof datos.tiempoEstimado === "string" ? datos.tiempoEstimado.trim() : "",
  };

  return { ok: true, tarea };
}

const ESTADO_ABIERTO_ORDEN = { Pendiente: 0, "En Proceso": 1 };
const URGENCIA_ORDEN = { Alta: 0, Media: 1, Baja: 2 };

function esTareaAbierta(tarea) {
  return tarea.estado === "Pendiente" || tarea.estado === "En Proceso";
}

function ordenarTareasAbiertas(tareas) {
  return [...tareas].sort((a, b) => {
    const estadoDiff = ESTADO_ABIERTO_ORDEN[a.estado] - ESTADO_ABIERTO_ORDEN[b.estado];
    if (estadoDiff !== 0) return estadoDiff;
    const urgenciaDiff = URGENCIA_ORDEN[a.urgencia] - URGENCIA_ORDEN[b.urgencia];
    if (urgenciaDiff !== 0) return urgenciaDiff;
    return compareIsoDates(a.fechaNecesidad, b.fechaNecesidad);
  });
}

export function getMyDayTasks(tareas, hoyIso) {
  const deHoy = tareas.filter((tarea) => esTareaAbierta(tarea) && tarea.fechaNecesidad === hoyIso);
  return ordenarTareasAbiertas(deHoy);
}

export function getAllOpenTasks(tareas) {
  return ordenarTareasAbiertas(tareas.filter(esTareaAbierta));
}

export function getCompletedTasks(tareas) {
  return tareas
    .filter((tarea) => tarea.estado === "Cumplida")
    .sort((a, b) => compareIsoDates(b.fechaNecesidad, a.fechaNecesidad));
}

export function getWelcomeCounts(tareas) {
  return {
    pendientes: tareas.filter((tarea) => tarea.estado === "Pendiente").length,
    enProceso: tareas.filter((tarea) => tarea.estado === "En Proceso").length,
    cumplidas: tareas.filter((tarea) => tarea.estado === "Cumplida").length,
  };
}

const CAMPOS_EDITABLES = ["descripcion", "fechaNecesidad", "urgencia", "observaciones", "tiempoEstimado"];

export function updateTask(tareas, id, cambios) {
  const tarea = tareas.find((t) => t.id === id);
  if (!tarea) {
    return { ok: false, error: "No se encontró la tarea." };
  }

  const validacion = validateTaskFields({
    descripcion: cambios.descripcion ?? tarea.descripcion,
    fechaNecesidad: cambios.fechaNecesidad ?? tarea.fechaNecesidad,
  });
  if (!validacion.ok) return validacion;

  for (const campo of CAMPOS_EDITABLES) {
    if (typeof cambios[campo] !== "string") continue;
    tarea[campo] = campo === "descripcion" || campo === "observaciones" || campo === "tiempoEstimado"
      ? cambios[campo].trim()
      : cambios[campo];
  }

  return { ok: true, tarea };
}

const TRANSICIONES_VALIDAS = {
  Pendiente: ["En Proceso", "Cumplida"],
  "En Proceso": ["Cumplida", "Pendiente"],
  Cumplida: ["Pendiente"],
};

export function getValidNextStates(estado) {
  return TRANSICIONES_VALIDAS[estado] ?? [];
}

export function changeTaskStatus(tareas, id, nuevoEstado) {
  const tarea = tareas.find((t) => t.id === id);
  if (!tarea) {
    return { ok: false, error: "No se encontró la tarea." };
  }

  if (!getValidNextStates(tarea.estado).includes(nuevoEstado)) {
    return { ok: false, error: `No se puede cambiar de "${tarea.estado}" a "${nuevoEstado}".` };
  }

  tarea.estado = nuevoEstado;
  return { ok: true, tarea };
}

export function deleteTask(tareas, id) {
  const index = tareas.findIndex((t) => t.id === id);
  if (index === -1) {
    return { ok: false, error: "No se encontró la tarea." };
  }
  tareas.splice(index, 1);
  return { ok: true };
}

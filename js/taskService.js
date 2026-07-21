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

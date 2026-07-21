import { test } from "node:test";
import assert from "node:assert/strict";
import {
  validateTaskFields,
  createTask,
  getMyDayTasks,
  getAllOpenTasks,
  getCompletedTasks,
  getWelcomeCounts,
  updateTask,
  changeTaskStatus,
  getValidNextStates,
  deleteTask,
} from "../../js/taskService.js";

function tarea(overrides) {
  return {
    id: overrides.id ?? crypto.randomUUID(),
    descripcion: "Tarea de prueba",
    fechaNecesidad: "2026-07-21",
    urgencia: "Media",
    estado: "Pendiente",
    observaciones: "",
    tiempoEstimado: "",
    ...overrides,
  };
}

test("validateTaskFields rechaza descripción vacía", () => {
  const resultado = validateTaskFields({ descripcion: "  ", fechaNecesidad: "2026-07-22" });
  assert.equal(resultado.ok, false);
});

test("validateTaskFields rechaza fecha de necesidad ausente o inválida", () => {
  assert.equal(validateTaskFields({ descripcion: "Pagar factura" }).ok, false);
  assert.equal(
    validateTaskFields({ descripcion: "Pagar factura", fechaNecesidad: "22/07/2026" }).ok,
    false,
  );
});

test("validateTaskFields acepta descripción y fecha válidas", () => {
  const resultado = validateTaskFields({ descripcion: "Pagar factura", fechaNecesidad: "2026-07-22" });
  assert.equal(resultado.ok, true);
});

test("createTask crea una tarea Pendiente con id único cuando los datos son válidos", () => {
  const resultado = createTask({
    descripcion: "Pagar factura de luz",
    fechaNecesidad: "2026-07-22",
    urgencia: "Alta",
  });

  assert.equal(resultado.ok, true);
  assert.equal(resultado.tarea.descripcion, "Pagar factura de luz");
  assert.equal(resultado.tarea.estado, "Pendiente");
  assert.equal(resultado.tarea.urgencia, "Alta");
  assert.equal(resultado.tarea.observaciones, "");
  assert.equal(resultado.tarea.tiempoEstimado, "");
  assert.equal(typeof resultado.tarea.id, "string");
  assert.ok(resultado.tarea.id.length > 0);
});

test("createTask conserva observaciones y tiempo estimado opcionales", () => {
  const resultado = createTask({
    descripcion: "Pagar factura de luz",
    fechaNecesidad: "2026-07-22",
    urgencia: "Media",
    observaciones: "Vence a fin de mes",
    tiempoEstimado: "10 minutos",
  });

  assert.equal(resultado.ok, true);
  assert.equal(resultado.tarea.observaciones, "Vence a fin de mes");
  assert.equal(resultado.tarea.tiempoEstimado, "10 minutos");
});

test("createTask rechaza datos sin descripción", () => {
  const resultado = createTask({ fechaNecesidad: "2026-07-22", urgencia: "Baja" });
  assert.equal(resultado.ok, false);
  assert.match(resultado.error, /descripción/i);
});

test("createTask rechaza datos sin fecha de necesidad", () => {
  const resultado = createTask({ descripcion: "Pagar factura", urgencia: "Baja" });
  assert.equal(resultado.ok, false);
  assert.match(resultado.error, /fecha de necesidad/i);
});

test("getMyDayTasks solo incluye Pendiente/En Proceso con fecha de necesidad de hoy", () => {
  const hoy = "2026-07-21";
  const tareas = [
    tarea({ id: "a", estado: "Pendiente", fechaNecesidad: hoy }),
    tarea({ id: "b", estado: "En Proceso", fechaNecesidad: hoy }),
    tarea({ id: "c", estado: "Cumplida", fechaNecesidad: hoy }),
    tarea({ id: "d", estado: "Pendiente", fechaNecesidad: "2026-07-22" }),
  ];

  const resultado = getMyDayTasks(tareas, hoy).map((t) => t.id);
  assert.deepEqual(resultado, ["a", "b"]);
});

test("getMyDayTasks agrupa Pendiente antes que En Proceso y ordena por urgencia Alta a Baja", () => {
  const hoy = "2026-07-21";
  const tareas = [
    tarea({ id: "enProceso-baja", estado: "En Proceso", urgencia: "Baja", fechaNecesidad: hoy }),
    tarea({ id: "pendiente-baja", estado: "Pendiente", urgencia: "Baja", fechaNecesidad: hoy }),
    tarea({ id: "pendiente-alta", estado: "Pendiente", urgencia: "Alta", fechaNecesidad: hoy }),
  ];

  const resultado = getMyDayTasks(tareas, hoy).map((t) => t.id);
  assert.deepEqual(resultado, ["pendiente-alta", "pendiente-baja", "enProceso-baja"]);
});

test("getAllOpenTasks no filtra por fecha y desempata por fecha de necesidad más próxima primero", () => {
  const tareas = [
    tarea({ id: "lejana", estado: "Pendiente", urgencia: "Alta", fechaNecesidad: "2026-08-01" }),
    tarea({ id: "cercana", estado: "Pendiente", urgencia: "Alta", fechaNecesidad: "2026-07-22" }),
    tarea({ id: "cumplida", estado: "Cumplida", fechaNecesidad: "2026-07-20" }),
  ];

  const resultado = getAllOpenTasks(tareas).map((t) => t.id);
  assert.deepEqual(resultado, ["cercana", "lejana"]);
});

test("getCompletedTasks solo incluye Cumplida, ordenadas de más reciente a más antigua", () => {
  const tareas = [
    tarea({ id: "vieja", estado: "Cumplida", fechaNecesidad: "2026-07-01" }),
    tarea({ id: "nueva", estado: "Cumplida", fechaNecesidad: "2026-07-20" }),
    tarea({ id: "pendiente", estado: "Pendiente", fechaNecesidad: "2026-07-25" }),
  ];

  const resultado = getCompletedTasks(tareas).map((t) => t.id);
  assert.deepEqual(resultado, ["nueva", "vieja"]);
});

test("getWelcomeCounts cuenta correctamente cada estado", () => {
  const tareas = [
    tarea({ estado: "Pendiente" }),
    tarea({ estado: "Pendiente" }),
    tarea({ estado: "En Proceso" }),
    tarea({ estado: "Cumplida" }),
  ];

  assert.deepEqual(getWelcomeCounts(tareas), { pendientes: 2, enProceso: 1, cumplidas: 1 });
});

test("updateTask modifica los campos editables de una tarea existente", () => {
  const tareas = [tarea({ id: "x", descripcion: "Original" })];
  const resultado = updateTask(tareas, "x", { descripcion: "Actualizada", observaciones: "nota" });

  assert.equal(resultado.ok, true);
  assert.equal(tareas[0].descripcion, "Actualizada");
  assert.equal(tareas[0].observaciones, "nota");
});

test("updateTask rechaza dejar la descripción o la fecha de necesidad vacías", () => {
  const tareas = [tarea({ id: "x" })];
  assert.equal(updateTask(tareas, "x", { descripcion: "" }).ok, false);
  assert.equal(updateTask(tareas, "x", { fechaNecesidad: "" }).ok, false);
});

test("updateTask devuelve error si el id no existe", () => {
  const resultado = updateTask([], "no-existe", { descripcion: "algo" });
  assert.equal(resultado.ok, false);
});

test("getValidNextStates refleja las transiciones de data-model.md", () => {
  assert.deepEqual(getValidNextStates("Pendiente"), ["En Proceso", "Cumplida"]);
  assert.deepEqual(getValidNextStates("En Proceso"), ["Cumplida", "Pendiente"]);
  assert.deepEqual(getValidNextStates("Cumplida"), ["Pendiente"]);
});

test("changeTaskStatus permite las transiciones válidas y rechaza las inválidas", () => {
  const tareas = [tarea({ id: "x", estado: "Pendiente" })];

  const invalida = changeTaskStatus(tareas, "x", "Cumplida");
  assert.equal(invalida.ok, true);
  assert.equal(tareas[0].estado, "Cumplida");

  const directoInvalido = changeTaskStatus(tareas, "x", "En Proceso");
  assert.equal(directoInvalido.ok, false);
});

test("changeTaskStatus devuelve error si el id no existe", () => {
  const resultado = changeTaskStatus([], "no-existe", "Pendiente");
  assert.equal(resultado.ok, false);
});

test("deleteTask elimina la tarea de la colección", () => {
  const tareas = [tarea({ id: "x" }), tarea({ id: "y" })];
  const resultado = deleteTask(tareas, "x");

  assert.equal(resultado.ok, true);
  assert.deepEqual(tareas.map((t) => t.id), ["y"]);
});

test("deleteTask devuelve error si el id no existe", () => {
  const resultado = deleteTask([], "no-existe");
  assert.equal(resultado.ok, false);
});

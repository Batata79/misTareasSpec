import { test } from "node:test";
import assert from "node:assert/strict";
import { validateTaskFields, createTask } from "../../js/taskService.js";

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

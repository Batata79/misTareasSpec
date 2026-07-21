function crearCampo(etiqueta, nombre, valor, tipo = "text") {
  const label = document.createElement("label");
  label.append(`${etiqueta} `);

  const input = document.createElement(tipo === "textarea" ? "textarea" : "input");
  if (tipo !== "textarea") input.type = tipo;
  input.name = nombre;
  input.value = valor ?? "";

  label.appendChild(input);
  return label;
}

function crearSelectUrgencia(valorActual) {
  const label = document.createElement("label");
  label.append("Urgencia ");

  const select = document.createElement("select");
  select.name = "urgencia";
  for (const opcion of ["Baja", "Media", "Alta"]) {
    const option = document.createElement("option");
    option.value = opcion;
    option.textContent = opcion;
    if (opcion === valorActual) option.selected = true;
    select.appendChild(option);
  }

  label.appendChild(select);
  return label;
}

const ETIQUETA_TRANSICION = {
  Pendiente: "Reabrir (volver a Pendiente)",
  "En Proceso": "Cambiar a En Proceso",
  Cumplida: "Marcar como Cumplida",
};

export function renderTaskDetail(container, tarea, { validNextStates = [], onSave, onChangeStatus, onDelete, onClose }) {
  container.innerHTML = "";

  const wrapper = document.createElement("div");
  wrapper.className = "task-detail";

  const heading = document.createElement("h3");
  heading.textContent = "Detalle de la tarea";
  wrapper.appendChild(heading);

  const errorEl = document.createElement("p");
  errorEl.className = "form-error";
  errorEl.hidden = true;
  wrapper.appendChild(errorEl);

  const form = document.createElement("form");
  form.setAttribute("aria-label", "Editar tarea");
  form.append(
    crearCampo("Descripción", "descripcion", tarea.descripcion),
    crearCampo("Fecha de necesidad", "fechaNecesidad", tarea.fechaNecesidad, "date"),
    crearSelectUrgencia(tarea.urgencia),
    crearCampo("Observaciones", "observaciones", tarea.observaciones, "textarea"),
    crearCampo("Tiempo estimado de resolución", "tiempoEstimado", tarea.tiempoEstimado),
  );

  const estadoActual = document.createElement("p");
  const estadoStrong = document.createElement("strong");
  estadoStrong.textContent = tarea.estado;
  estadoActual.append("Estado actual: ", estadoStrong);
  form.appendChild(estadoActual);

  const guardarButton = document.createElement("button");
  guardarButton.type = "submit";
  guardarButton.textContent = "Guardar cambios";
  form.appendChild(guardarButton);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const datos = Object.fromEntries(new FormData(form).entries());
    const resultado = onSave(datos);
    if (resultado && resultado.ok === false) {
      errorEl.textContent = resultado.error;
      errorEl.hidden = false;
    } else {
      errorEl.hidden = true;
    }
  });
  wrapper.appendChild(form);

  if (validNextStates.length > 0) {
    const statusSection = document.createElement("div");
    statusSection.className = "task-status-actions";
    for (const estado of validNextStates) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = ETIQUETA_TRANSICION[estado] ?? `Cambiar a ${estado}`;
      button.addEventListener("click", () => onChangeStatus(estado));
      statusSection.appendChild(button);
    }
    wrapper.appendChild(statusSection);
  }

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Eliminar tarea";
  deleteButton.addEventListener("click", onDelete);
  wrapper.appendChild(deleteButton);

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.textContent = "Cerrar";
  closeButton.addEventListener("click", onClose);
  wrapper.appendChild(closeButton);

  container.appendChild(wrapper);
}

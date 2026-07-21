export function renderTaskDetail(container, tarea, onClose) {
  container.innerHTML = "";

  const wrapper = document.createElement("div");
  wrapper.className = "task-detail";

  const heading = document.createElement("h3");
  heading.textContent = "Detalle de la tarea";
  wrapper.appendChild(heading);

  const campos = [
    ["Descripción", tarea.descripcion],
    ["Estado", tarea.estado],
    ["Urgencia", tarea.urgencia],
    ["Fecha de necesidad", tarea.fechaNecesidad],
  ];
  if (tarea.observaciones) campos.push(["Observaciones", tarea.observaciones]);
  if (tarea.tiempoEstimado) campos.push(["Tiempo estimado de resolución", tarea.tiempoEstimado]);

  for (const [etiqueta, valor] of campos) {
    const p = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = `${etiqueta}: `;
    p.appendChild(strong);
    p.append(valor);
    wrapper.appendChild(p);
  }

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.textContent = "Cerrar";
  closeButton.addEventListener("click", onClose);
  wrapper.appendChild(closeButton);

  container.appendChild(wrapper);
}

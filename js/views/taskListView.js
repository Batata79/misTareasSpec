const SECCION_POR_ESTADO = {
  Pendiente: "Pendientes",
  "En Proceso": "En Proceso",
  Cumplida: "Cumplidas",
};

const ESTADOS_ORDEN = ["Pendiente", "En Proceso", "Cumplida"];

export function renderTaskList(container, tareas, onSelect, tituloVista) {
  container.innerHTML = "";

  if (tituloVista) {
    const heading = document.createElement("h2");
    heading.textContent = tituloVista;
    container.appendChild(heading);
  }

  let seccionesRenderizadas = 0;

  for (const estado of ESTADOS_ORDEN) {
    const tareasDelEstado = tareas.filter((tarea) => tarea.estado === estado);
    if (tareasDelEstado.length === 0) continue;
    seccionesRenderizadas += 1;

    const section = document.createElement("section");
    section.className = "task-section";

    const heading = document.createElement("h3");
    heading.textContent = SECCION_POR_ESTADO[estado];
    section.appendChild(heading);

    const list = document.createElement("ul");
    for (const tarea of tareasDelEstado) {
      const item = document.createElement("li");
      item.tabIndex = 0;
      item.textContent = `${tarea.descripcion} — ${tarea.estado} — ${tarea.urgencia} — ${tarea.fechaNecesidad}`;
      item.addEventListener("click", () => onSelect(tarea.id));
      item.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(tarea.id);
        }
      });
      list.appendChild(item);
    }
    section.appendChild(list);
    container.appendChild(section);
  }

  if (seccionesRenderizadas === 0) {
    const empty = document.createElement("p");
    empty.className = "task-list-empty";
    empty.textContent = "No hay tareas para mostrar en este listado.";
    container.appendChild(empty);
  }
}

const ACCESOS = [
  ["mi-dia", "Ver mi día"],
  ["todas", "Ver Todas las Tareas"],
  ["cumplidas", "Ver Cumplidas"],
];

export function renderWelcome(container, { hoyIso, counts, onNavigate }) {
  container.innerHTML = "";

  const heading = document.createElement("h2");
  heading.textContent = "Tus tareas del día";

  const fecha = document.createElement("p");
  fecha.textContent = hoyIso;

  const contadores = document.createElement("p");
  contadores.className = "welcome-counts";
  contadores.textContent =
    `Pendientes: ${counts.pendientes} · En Proceso: ${counts.enProceso} · Cumplidas: ${counts.cumplidas}`;

  const nav = document.createElement("nav");
  nav.className = "welcome-nav";
  for (const [vista, etiqueta] of ACCESOS) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = etiqueta;
    boton.addEventListener("click", () => onNavigate(vista));
    nav.appendChild(boton);
  }

  container.append(heading, fecha, contadores, nav);
}

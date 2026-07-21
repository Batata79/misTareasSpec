import { loadTasks, saveTasks } from "./taskStore.js";
import { createTask } from "./taskService.js";
import { renderTaskList } from "./views/taskListView.js";
import { renderTaskDetail } from "./views/taskDetailView.js";

const state = {
  tareas: loadTasks(),
};

const app = document.getElementById("app");

const form = document.createElement("form");
form.setAttribute("aria-label", "Nueva tarea");
form.innerHTML = `
  <h2>Nueva tarea</h2>
  <p class="form-error" hidden></p>
  <label>
    Descripción
    <input type="text" name="descripcion" />
  </label>
  <label>
    Fecha de necesidad
    <input type="date" name="fechaNecesidad" />
  </label>
  <label>
    Urgencia
    <select name="urgencia">
      <option value="Baja">Baja</option>
      <option value="Media" selected>Media</option>
      <option value="Alta">Alta</option>
    </select>
  </label>
  <label>
    Observaciones (opcional)
    <textarea name="observaciones"></textarea>
  </label>
  <label>
    Tiempo estimado de resolución (opcional)
    <input type="text" name="tiempoEstimado" />
  </label>
  <button type="submit">Crear tarea</button>
`;

const listContainer = document.createElement("div");
listContainer.className = "task-list-container";

const detailContainer = document.createElement("div");
detailContainer.className = "task-detail-container";
detailContainer.hidden = true;

app.append(form, listContainer, detailContainer);

const errorEl = form.querySelector(".form-error");

function renderList() {
  renderTaskList(listContainer, state.tareas, openDetail);
}

function openDetail(id) {
  const tarea = state.tareas.find((t) => t.id === id);
  if (!tarea) return;
  detailContainer.hidden = false;
  renderTaskDetail(detailContainer, tarea, closeDetail);
}

function closeDetail() {
  detailContainer.hidden = true;
  detailContainer.innerHTML = "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const datos = Object.fromEntries(new FormData(form).entries());
  const resultado = createTask(datos);

  if (!resultado.ok) {
    errorEl.textContent = resultado.error;
    errorEl.hidden = false;
    return;
  }

  errorEl.hidden = true;
  state.tareas.push(resultado.tarea);
  saveTasks(state.tareas);
  form.reset();
  renderList();
});

renderList();

import { loadTasks, saveTasks } from "./taskStore.js";
import {
  createTask,
  getTodayIso,
  getMyDayTasks,
  getAllOpenTasks,
  getCompletedTasks,
  getWelcomeCounts,
  updateTask,
  changeTaskStatus,
  deleteTask,
  getValidNextStates,
} from "./taskService.js";
import { renderTaskList } from "./views/taskListView.js";
import { renderTaskDetail } from "./views/taskDetailView.js";
import { renderWelcome } from "./views/welcomeView.js";

const state = {
  tareas: loadTasks(),
  vista: "welcome",
};

const app = document.getElementById("app");

const welcomeContainer = document.createElement("div");
welcomeContainer.className = "welcome-container";

const backButton = document.createElement("button");
backButton.type = "button";
backButton.textContent = "← Volver";
backButton.addEventListener("click", () => navigate("welcome"));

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

app.append(welcomeContainer, backButton, form, listContainer, detailContainer);

const errorEl = form.querySelector(".form-error");

const TITULO_POR_VISTA = {
  "mi-dia": "Ver mi día",
  todas: "Ver Todas las Tareas",
  cumplidas: "Ver Cumplidas",
};

function tareasParaVista(vista) {
  if (vista === "mi-dia") return getMyDayTasks(state.tareas, getTodayIso());
  if (vista === "todas") return getAllOpenTasks(state.tareas);
  return getCompletedTasks(state.tareas);
}

function render() {
  const enBienvenida = state.vista === "welcome";

  welcomeContainer.hidden = !enBienvenida;
  backButton.hidden = enBienvenida;
  listContainer.hidden = enBienvenida;
  form.hidden = enBienvenida || state.vista === "cumplidas";

  if (enBienvenida) {
    renderWelcome(welcomeContainer, {
      hoyIso: getTodayIso(),
      counts: getWelcomeCounts(state.tareas),
      onNavigate: navigate,
    });
    return;
  }

  renderTaskList(listContainer, tareasParaVista(state.vista), openDetail, TITULO_POR_VISTA[state.vista]);
}

function navigate(vista) {
  state.vista = vista;
  render();
}

function openDetail(id) {
  const tarea = state.tareas.find((t) => t.id === id);
  if (!tarea) return;

  detailContainer.hidden = false;
  renderTaskDetail(detailContainer, tarea, {
    validNextStates: getValidNextStates(tarea.estado),
    onSave: (datos) => {
      const resultado = updateTask(state.tareas, id, datos);
      if (resultado.ok) {
        saveTasks(state.tareas);
        render();
        openDetail(id);
      }
      return resultado;
    },
    onChangeStatus: (nuevoEstado) => {
      const resultado = changeTaskStatus(state.tareas, id, nuevoEstado);
      if (resultado.ok) {
        saveTasks(state.tareas);
        render();
        openDetail(id);
      }
    },
    onDelete: () => {
      const resultado = deleteTask(state.tareas, id);
      if (resultado.ok) {
        saveTasks(state.tareas);
        closeDetail();
        render();
      }
    },
    onClose: closeDetail,
  });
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
  render();
});

render();

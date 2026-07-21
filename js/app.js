import { loadTasks } from "./taskStore.js";

const state = {
  tareas: loadTasks(),
};

// El renderizado y el cableado de vistas se agregan en las historias de
// usuario siguientes (US1, US2, US3).

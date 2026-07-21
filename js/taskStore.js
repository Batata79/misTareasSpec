const STORAGE_KEY = "misTareas.tareas";

export function loadTasks() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveTasks(tareas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
}

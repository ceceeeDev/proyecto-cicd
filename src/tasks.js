export function addTask(tasks, title, id = crypto.randomUUID()) {
  const clean = title.trim();
  if (!clean) throw new Error('Escribe una tarea.');
  if (clean.length > 120) throw new Error('La tarea debe tener hasta 120 caracteres.');
  if (tasks.some(task => task.id === id)) throw new Error('Identificador repetido.');
  return [...tasks, { id, title: clean, completed: false }];
}
export function toggleTask(tasks, id) {
  return tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task);
}
export function removeTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}

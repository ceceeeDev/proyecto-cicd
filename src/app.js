import { addTask, toggleTask, removeTask } from './tasks.js';
let tasks = [];
try {
  const saved = JSON.parse(localStorage.getItem('mis-tareas') || '[]');
  if (Array.isArray(saved)) tasks = saved.filter(t => t && typeof t.id === 'string' && typeof t.title === 'string' && typeof t.completed === 'boolean');
} catch { tasks = []; }
const list = document.querySelector('#tasks');
const input = document.querySelector('#title');
const error = document.querySelector('#error');
function render() {
  list.replaceChildren();
  for (const task of tasks) {
    const row = document.createElement('li');
    const check = document.createElement('input');
    check.type = 'checkbox'; check.checked = task.completed;
    check.setAttribute('aria-label', `Completar ${task.title}`);
    check.addEventListener('change', () => { tasks = toggleTask(tasks, task.id); save(); });
    const title = document.createElement('span');
    title.textContent = task.title;
    title.className = task.completed ? 'done' : '';
    const remove = document.createElement('button');
    remove.textContent = 'Eliminar'; remove.className = 'remove';
    remove.setAttribute('aria-label', `Eliminar ${task.title}`);
    remove.addEventListener('click', () => { tasks = removeTask(tasks, task.id); save(); });
    row.append(check, title, remove); list.append(row);
  }
  document.querySelector('#empty').hidden = tasks.length > 0;
  document.querySelector('#count').textContent = `${tasks.filter(t => !t.completed).length} pendientes · ${tasks.filter(t => t.completed).length} completadas`;
}
function save() {
  try { localStorage.setItem('mis-tareas', JSON.stringify(tasks)); error.textContent = ''; }
  catch { error.textContent = 'No se pudieron guardar los cambios en este navegador.'; }
  render();
}
document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  try { tasks = addTask(tasks, input.value); input.value = ''; save(); input.focus(); }
  catch (e) { error.textContent = e.message; }
});
render();

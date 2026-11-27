import test from 'node:test';
import assert from 'node:assert/strict';
import { addTask, toggleTask, removeTask } from '../src/tasks.js';
test('agrega una tarea pendiente y elimina espacios', () => {
  assert.deepEqual(addTask([], '  Estudiar CI  ', 'a'), [{ id:'a', title:'Estudiar CI', completed:false }]);
});
test('rechaza una tarea vac�a', () => assert.throws(() => addTask([], '   '), /Escribe/));
test('rechaza textos de m�s de 120 caracteres', () => assert.throws(() => addTask([], 'x'.repeat(121)), /120/));
test('rechaza identificadores repetidos', () => assert.throws(() => addTask(addTask([], 'A', 'a'), 'B', 'a'), /repetido/));
test('completa y vuelve a activar una tarea', () => {
  const tasks = addTask([], 'A', 'a');
  assert.equal(toggleTask(tasks, 'a')[0].completed, true);
  assert.equal(toggleTask(toggleTask(tasks, 'a'), 'a')[0].completed, false);
  assert.equal(tasks[0].completed, false);
});
test('elimina solo la tarea elegida', () => {
  const tasks = addTask(addTask([], 'A', 'a'), 'B', 'b');
  assert.deepEqual(removeTask(tasks, 'a'), [{id:'b',title:'B',completed:false}]);
  assert.equal(tasks.length, 2);
});
test('un identificador desconocido no modifica las tareas', () => {
  const tasks = addTask([], 'A', 'a');
  assert.deepEqual(toggleTask(tasks, 'desconocido'), tasks);
  assert.deepEqual(removeTask(tasks, 'desconocido'), tasks);
});

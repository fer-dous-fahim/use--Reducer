export default function generateNextId(todos) {
  const nextId = todos.reduce((maxId, todo) => {
    return Math.max(maxId, todo.id);
  }, 0);

  return nextId + 1;
}

import TodoItem from "./TodoItem";

/**
 * TodoList.js
 *
 * Renders the full list of todos or appropriate feedback states
 * (loading spinner, error message, or empty state).
 *
 * Purely presentational — receives data via props, emits no side effects.
 */

function TodoList({ todos, loading, error }) {
  if (loading) {
    return <p className="todo-list__status">Loading todos…</p>;
  }

  if (error) {
    return <p className="todo-list__status todo-list__status--error">⚠ {error}</p>;
  }

  if (todos.length === 0) {
    return <p className="todo-list__status">No todos yet. Add one below!</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo, index) => (
        <TodoItem key={index} description={todo.description} />
      ))}
    </ul>
  );
}

export default TodoList;

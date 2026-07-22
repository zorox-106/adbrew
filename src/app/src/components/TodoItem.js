/**
 * TodoItem.js
 *
 * Presentational component for a single todo entry.
 * Kept intentionally small — easy to extend (e.g. add delete/edit buttons later).
 */

function TodoItem({ description }) {
  return (
    <li className="todo-item">
      <span className="todo-item__bullet">✓</span>
      <span className="todo-item__text">{description}</span>
    </li>
  );
}

export default TodoItem;

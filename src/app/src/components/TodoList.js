import React from 'react';
import TodoItem from './TodoItem';

export default function TodoList({ todos, loading, error }) {
  if (loading) return <p className="status-text">Loading todos...</p>;
  if (error) return <p className="status-text error">{error}</p>;
  if (!todos.length) return <p className="status-text">No todos available.</p>;

  return (
    <ul className="todo-list">
      {todos.map((todo, index) => (
        <TodoItem key={index} description={todo.description} />
      ))}
    </ul>
  );
}

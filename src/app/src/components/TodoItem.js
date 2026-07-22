import React from 'react';

export default function TodoItem({ description }) {
  return (
    <li className="todo-item">
      <span className="todo-icon">✓</span>
      <span>{description}</span>
    </li>
  );
}

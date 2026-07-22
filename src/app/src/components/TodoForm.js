import React, { useState } from 'react';
import { createTodo } from '../api/todoApi';

export default function TodoForm({ onSuccess }) {
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const text = description.trim();
    if (!text) {
      setError('Please enter a todo description');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      await createTodo(text);
      setDescription('');
      onSuccess();
    } catch (err) {
      setError(err.message || 'Failed to create todo');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="todo-input">ToDo: </label>
        <input
          id="todo-input"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter todo..."
          disabled={submitting}
        />
      </div>

      {error && <p className="form-error">{error}</p>}

      <div style={{ marginTop: '8px' }}>
        <button type="submit" disabled={submitting}>
          {submitting ? 'Adding...' : 'Add ToDo!'}
        </button>
      </div>
    </form>
  );
}

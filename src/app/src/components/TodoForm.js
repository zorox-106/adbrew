import { useState } from "react";
import { createTodo } from "../api/todoApi";

/**
 * TodoForm.js
 *
 * Controlled form for creating a new todo.
 * Manages its own local state for the input field and submission lifecycle.
 *
 * On successful submission it calls `onSuccess` (provided by the parent)
 * so the parent can trigger a list refresh — no direct data coupling.
 *
 * @param {{ onSuccess: Function }} props
 */
function TodoForm({ onSuccess }) {
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmed = description.trim();
    if (!trimmed) {
      setError("Please enter a todo description.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      await createTodo(trimmed);
      setDescription(""); // Reset field on success
      onSuccess();         // Notify parent to refresh the list
    } catch (err) {
      setError(err.message || "Failed to create todo. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <div className="todo-form__field">
        <label htmlFor="todo-description" className="todo-form__label">
          Todo Description
        </label>
        <input
          id="todo-description"
          type="text"
          className="todo-form__input"
          placeholder="What needs to be done?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={submitting}
          autoComplete="off"
        />
      </div>

      {error && <p className="todo-form__error">⚠ {error}</p>}

      <button
        type="submit"
        className="todo-form__button"
        disabled={submitting}
      >
        {submitting ? "Adding…" : "Add Todo"}
      </button>
    </form>
  );
}

export default TodoForm;

import { useState, useEffect, useCallback } from "react";
import { fetchTodos } from "../api/todoApi";

/**
 * useTodos — custom hook
 *
 * Manages the lifecycle of the todo list:
 *   - Fetches todos from the API on mount
 *   - Exposes a `refetch` callback so parent components can trigger a refresh
 *     (e.g. after a new todo is created via the form)
 *   - Tracks loading and error states so the UI can respond appropriately
 *
 * Separating data-fetching logic into a hook keeps App.js and TodoList.js
 * purely presentational — they only consume state, not produce it.
 *
 * @returns {{ todos: Array, loading: boolean, error: string|null, refetch: Function }}
 */
function useTodos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message || "Failed to load todos.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch on initial mount
  useEffect(() => {
    refetch();
  }, [refetch]);

  return { todos, loading, error, refetch };
}

export default useTodos;

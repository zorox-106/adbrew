/**
 * todoApi.js
 *
 * Centralised abstraction over all API calls to the Django backend.
 * Keeps fetch logic out of components and hooks — single place to update base URL,
 * headers, or error parsing if the backend changes.
 */

const BASE_URL = "http://localhost:8000";

/**
 * Shared fetch wrapper that handles JSON parsing and throws on non-2xx responses.
 * @param {string} endpoint
 * @param {RequestInit} options
 * @returns {Promise<any>}
 */
async function apiFetch(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    // Try to surface a structured error message from the backend
    let errorMessage = `HTTP ${response.status}`;
    try {
      const errorBody = await response.json();
      errorMessage = errorBody.error || errorMessage;
    } catch {
      // Response body wasn't JSON — use status text
      errorMessage = response.statusText || errorMessage;
    }
    throw new Error(errorMessage);
  }

  // 204 No Content — return null instead of trying to parse empty body
  if (response.status === 204) return null;

  return response.json();
}

/**
 * Fetch all todo items from the backend.
 * @returns {Promise<Array<{description: string}>>}
 */
export async function fetchTodos() {
  return apiFetch("/todos/");
}

/**
 * Create a new todo item.
 * @param {string} description
 * @returns {Promise<{description: string}>}
 */
export async function createTodo(description) {
  return apiFetch("/todos/", {
    method: "POST",
    body: JSON.stringify({ description }),
  });
}

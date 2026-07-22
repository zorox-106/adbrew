import "./App.css";
import useTodos from "./hooks/useTodos";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";

/**
 * App.js — Root component
 *
 * Acts as the composition root — wires together the todo list (via useTodos hook)
 * and the create form (TodoForm). Keeps no business logic itself.
 *
 * Data flow:
 *   useTodos → provides { todos, loading, error, refetch }
 *   TodoList → renders list state
 *   TodoForm → on success calls refetch() to reload the list from the API
 */
function App() {
  const { todos, loading, error, refetch } = useTodos();

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Adbrew Todos</h1>
        <p className="app__subtitle">Stay organised. Get things done.</p>
      </header>

      <main className="app__main">
        <section className="app__section" aria-label="Create a new todo">
          <h2 className="app__section-title">Create a Todo</h2>
          <TodoForm onSuccess={refetch} />
        </section>

        <section className="app__section" aria-label="Todo list">
          <h2 className="app__section-title">Todo List</h2>
          <TodoList todos={todos} loading={loading} error={error} />
        </section>
      </main>
    </div>
  );
}

export default App;

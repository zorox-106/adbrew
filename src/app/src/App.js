import React from 'react';
import useTodos from './hooks/useTodos';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import './App.css';

export function App() {
  const { todos, loading, error, refetch } = useTodos();

  return (
    <div className="App">
      <div className="container">
        <div className="section">
          <h1>List of TODOs</h1>
          <TodoList todos={todos} loading={loading} error={error} />
        </div>

        <div className="section">
          <h1>Create a ToDo</h1>
          <TodoForm onSuccess={refetch} />
        </div>
      </div>
    </div>
  );
}

export default App;

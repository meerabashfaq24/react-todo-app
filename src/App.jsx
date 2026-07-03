import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    document.title = `Todos (${todos.length})`;
  }, [todos]);

  const addTodo = (text) => {
    if (!text.trim()) return;

    const newTodo = {
      id: Date.now(),
      text,
    };

    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="container">
      <h1>React To-Do App</h1>

      <TodoForm addTodo={addTodo} />

      {todos.length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        <TodoList todos={todos} deleteTodo={deleteTodo} />
      )}

      <p>Total Tasks: {todos.length}</p>
    </div>
  );
}

export default App;
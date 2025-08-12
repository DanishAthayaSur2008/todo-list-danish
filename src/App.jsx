import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoItem from "./components/TodoItem";
import "./index.css";

export default function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (task) => {
    setTodos([...todos, task]);
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1>✨ Todo List Danish</h1>
      <TodoInput addTodo={addTodo} />
      {todos.map((todo, index) => (
        <TodoItem
          key={index}
          text={todo}
          deleteTodo={() => deleteTodo(index)}
        />
      ))}
    </div>
  );
}

import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/todos";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  // Get token from localStorage
  const token = localStorage.getItem("token");

  // ✅ Fetch Todos
  const fetchTodos = async () => {
    try {
      const res = await axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTodos(res.data);
    } catch (err) {
      console.error("Error fetching todos:", err.response?.data);
    }
  };

  // ✅ Create Todo
  const createTodo = async () => {
    if (!title) return;

    try {
      await axios.post(
        API_URL,
        { title },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTitle("");
      fetchTodos();
    } catch (err) {
      console.error("Error creating todo:", err.response?.data);
    }
  };

  // Load todos on page load
  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Todos</h2>

      <input
        type="text"
        placeholder="Enter todo..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={createTodo}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            {todo.title} {todo.completed ? "✅" : "❌"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
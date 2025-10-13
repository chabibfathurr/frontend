import React, { useState, useEffect } from "react";
import axios from "axios";

function TodoPage() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [keterangan, setKeterangan] = useState("");

  const API_URL = "http://localhost:3000/todo"; // sesuaikan port backend-mu

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await axios.get(API_URL);
    setTodos(res.data);
  };

  const addTodo = async () => {
    if (!newTodo.trim()) return;
    await axios.post(API_URL, { name: newTodo, keterangan });
    setNewTodo("");
    setKeterangan("");
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchTodos();
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "auto" }}>
      <h1>📝 Todo App</h1>

      <div style={{ marginBottom: "1rem" }}>
        <input
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Nama todo..."
          style={{ width: "100%", padding: "0.5rem", marginBottom: "0.5rem" }}
        />
        <textarea
          value={keterangan}
          onChange={(e) => setKeterangan(e.target.value)}
          placeholder="Keterangan..."
          style={{ width: "100%", padding: "0.5rem" }}
        />
        <button
          onClick={addTodo}
          style={{ marginTop: "0.5rem", width: "100%" }}
        >
          Tambah
        </button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id} style={{ marginBottom: "1rem" }}>
            <strong>{todo.name}</strong>
            <p>{todo.keterangan}</p>
            <button
              onClick={() => deleteTodo(todo.id)}
              style={{ color: "red" }}
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoPage;

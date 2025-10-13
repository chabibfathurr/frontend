import { useEffect, useState } from "react";
import { getTodos, createTodo, deleteTodo } from "../api/todoApi";

function Home() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const data = await getTodos();
    setTodos(data);
  };

  const handleAddTodo = async () => {
    if (!newTodo.trim()) return;
    await createTodo({ title: newTodo });
    setNewTodo("");
    fetchTodos();
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
    fetchTodos();
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>📋 Todo List</h1>

      <div style={{ marginTop: "1rem" }}>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Tambah todo baru"
        />
        <button onClick={handleAddTodo}>Tambah</button>
      </div>

      <ul style={{ marginTop: "1rem" }}>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title}
            <button
              style={{ marginLeft: "10px", color: "red" }}
              onClick={() => handleDelete(todo.id)}
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;

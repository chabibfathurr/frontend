import { useEffect, useState } from "react";
import axios from "axios";

interface Todo {
  id: number;
  name: string;
  keterangan: string;
}

const Home = () => {
  const [form, setForm] = useState({ name: "", keterangan: "" });
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  const API_URL = "http://localhost:3000/todo";

  // Ambil data dari API
  const fetchTodos = async () => {
    try {
      const res = await axios.get(API_URL);
      setTodos(res.data);
    } catch (err) {
      console.error("Gagal mengambil data:", err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Tambah atau update todo
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editId !== null) {
        await axios.post(`${API_URL}/update`, { id: editId, ...form });
        setEditId(null);
      } else {
        await axios.post(`${API_URL}/add`, form);
      }

      fetchTodos();
      setForm({ name: "", keterangan: "" });
    } catch (error) {
      console.error("Gagal menyimpan data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Hapus todo
  const handleDelete = async (id: number) => {
    try {
      await axios.post(`${API_URL}/delete`, { id });
      fetchTodos();
    } catch (err) {
      console.error("Gagal menghapus data:", err);
    }
  };

  // Edit todo
  const handleEdit = (todo: Todo) => {
    setForm({ name: todo.name, keterangan: todo.keterangan });
    setEditId(todo.id);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-5 border border-gray-300 rounded-lg shadow-md font-sans">
      <h2 className="text-2xl font-bold mb-5 text-center">Todo Form</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="name"
          placeholder="Nama"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <input
          type="text"
          name="keterangan"
          placeholder="Keterangan"
          value={form.keterangan}
          onChange={(e) => setForm({ ...form, keterangan: e.target.value })}
          className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-all"
        >
          {loading ? "Menyimpan..." : editId !== null ? "Update" : "Tambah"}
        </button>
      </form>

      <hr className="my-6" />

      <h3 className="text-lg font-semibold mb-3">Data dari Database:</h3>
      {todos.length === 0 ? (
        <p className="text-gray-500">Belum ada data</p>
      ) : (
        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="border border-gray-200 rounded-md p-2 flex justify-between items-center"
            >
              <span>
                <strong>{todo.name}</strong> — {todo.keterangan}
              </span>
              <div className="space-x-2">
                <button
                  onClick={() => handleEdit(todo)}
                  className="bg-yellow-400 hover:bg-yellow-500 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Home;

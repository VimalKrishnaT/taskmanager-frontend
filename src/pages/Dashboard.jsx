import { useEffect, useState } from "react";
import { apiRequest } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    loadTasks();
  }, []);

  async function loadTasks() {
    const data = await apiRequest("/tasks/", "GET", null, token);
    setTasks(data);
  }

  async function addTask(e) {
    e.preventDefault();
    if (!title) return;

    const newTask = await apiRequest("/tasks/", "POST", { title }, token);
    setTasks(prev => [newTask, ...prev]);
    setTitle("");
  }

  async function toggleTask(id) {
    const updated = await apiRequest(`/tasks/${id}/`, "PATCH", {}, token);
    setTasks(prev => prev.map(t => (t.id === id ? updated : t)));
  }

  async function deleteTask(id) {
    await apiRequest(`/tasks/${id}/`, "DELETE", null, token);
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  return (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center">
    <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">

      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-sm text-gray-400">TaskManager Pro</p>
          <h2 className="text-3xl font-extrabold tracking-tight">My Tasks</h2>
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/login");
          }}
          className="text-sm text-red-500 hover:underline"
        >
          Logout
        </button>
      </div>

      <form onSubmit={addTask} className="flex gap-2 mb-4">
        <input
          className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
          placeholder="New task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700">
          Add
        </button>
      </form>

      <ul className="space-y-2">
        {tasks.map(t => (
          <li
            key={t.id}
            className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg shadow-sm hover:shadow-md transition"
          >
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => toggleTask(t.id)}
            >
              <span>{t.completed ? "✅" : "⬜"}</span>
              <span className={t.completed ? "line-through text-gray-400" : ""}>
                {t.title}
              </span>
            </div>

            <button
              onClick={() => deleteTask(t.id)}
              className="text-red-500 hover:text-red-700"
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  </div>
);
}
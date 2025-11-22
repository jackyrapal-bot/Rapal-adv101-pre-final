"use client";
import { useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("todo"); // todo | completed
  const [search, setSearch] = useState("");

  // Create Task
  const addTask = () => {
    if (!input.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: input.trim(), done: false }
    ]);
    setInput("");
  };

  // Update Task
  const updateTask = (id, updated) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, text: updated } : t)));
    setEditingId(null);
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Mark Complete
  const toggleDone = (id) => {
    setTasks(
      tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  // Filter + Search
  const filteredTasks = tasks.filter(t => {
    const matchesFilter = filter === "todo" ? !t.done : t.done;
    const matchesSearch = t.text.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-zinc-100 flex justify-center p-8">
      <div className="w-full max-w-xl bg-white p-6 rounded-xl shadow-md">

        {/* Title */}
        <h1 className="text-3xl font-bold mb-6">To-Do App</h1>

        {/* Add Task */}
        <div className="flex gap-2 mb-6">
          <input
            className="flex-1 border px-3 py-2 rounded"
            placeholder="Add a task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            onClick={addTask}
            className="bg-black text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-3 mb-4">
          <button
            className={`px-4 py-2 rounded ${filter === "todo" ? "bg-black text-white" : "bg-zinc-200"}`}
            onClick={() => setFilter("todo")}
          >
            To Do
          </button>
          <button
            className={`px-4 py-2 rounded ${filter === "completed" ? "bg-black text-white" : "bg-zinc-200"}`}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>

        {/* Search */}
        <input
          className="w-full border px-3 py-2 mb-4 rounded"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Task List */}
        <ul className="space-y-3">
          {filteredTasks.map(task => (
            <li key={task.id} className="flex items-center justify-between bg-zinc-50 p-3 rounded border">
              
              {/* Editing Mode */}
              {editingId === task.id ? (
                <input
                  className="flex-1 border px-2 py-1 mr-2 rounded"
                  defaultValue={task.text}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") updateTask(task.id, e.target.value);
                  }}
                />
              ) : (
                <span
                  className={`flex-1 ${task.done ? "line-through text-zinc-500" : ""}`}
                >
                  {task.text}
                </span>
              )}

              {/* Buttons */}
              <div className="flex gap-2">
                <button
                  className="text-blue-600"
                  onClick={() =>
                    editingId === task.id
                      ? updateTask(task.id, task.text)
                      : setEditingId(task.id)
                  }
                >
                  {editingId === task.id ? "Save" : "Edit"}
                </button>

                <button
                  className="text-green-600"
                  onClick={() => toggleDone(task.id)}
                >
                  {task.done ? "Undo" : "Done"}
                </button>

                <button
                  className="text-red-600"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>

            </li>
          ))}
        </ul>

        {/* Empty State */}
        {filteredTasks.length === 0 && (
          <p className="text-center text-zinc-500 mt-4">No tasks found.</p>
        )}

      </div>
    </div>
  );
}

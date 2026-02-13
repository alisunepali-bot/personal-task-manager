import { useState, useEffect } from "react";

function ManageTasks() {
  const [tasks, setTasks] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  const toggleComplete = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    setEditText(tasks[index].text);
  };

  const saveEdit = (index) => {
    const updated = [...tasks];
    updated[index].text = editText;
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
    setEditingIndex(null);
    setEditText("");
  };

  return (
    <div className="card">
      <h2>📋 Manage Tasks ({tasks.length})</h2>
      {tasks.length === 0 && <p>No tasks yet!</p>}
      {tasks.map((task, index) => (
        <div
          key={index}
          className="task-item"
          style={{
            textDecoration: task.completed ? "line-through" : "none",
            color: task.completed ? "#aaa" : "#fff"
          }}
        >
          {editingIndex === index ? (
            <>
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <button onClick={() => saveEdit(index)}>Save</button>
              <button onClick={() => setEditingIndex(null)}>Cancel</button>
            </>
          ) : (
            <>
              <span>{task.text}</span>
              <div>
                <button onClick={() => toggleComplete(index)}>
                  {task.completed ? "Undo" : "Done"}
                </button>
                <button onClick={() => startEdit(index)}>Edit</button>
                <button onClick={() => deleteTask(index)}>Delete</button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default ManageTasks;

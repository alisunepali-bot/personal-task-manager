import { useState } from "react";

function AddTask() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  const handleAdd = () => {
    if (task.trim() === "") return;
    const newTasks = [...tasks, { text: task, completed: false }];
    setTasks(newTasks);
    localStorage.setItem("tasks", JSON.stringify(newTasks));
    setTask("");
  };

  return (
    <div className="card">
      <h2>🚀 Add New Task</h2>
      <input
        type="text"
        placeholder="Enter your task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={handleAdd}>Add Task</button>

      {tasks.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          {tasks.map((t, i) => (
            <div key={i} className="task-item">
              {t.text}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AddTask;

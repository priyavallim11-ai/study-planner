import { useState } from "react";
import "../styles/Task.css";

function TaskForm({ subjects, tasks, setTasks }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [priority, setPriority] = useState("Medium");

  const addTask = () => {
    if (!title || !subject || !date) {
      alert("Please fill all fields.");
      return;
    }

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title,
        subject,
        date,
        priority,
        completed: false,
      },
    ]);

    setTitle("");
    setSubject("");
    setDate("");
    setPriority("Medium");
  };

  return (
    <div className="task-container">
      <h2>📝 Study Tasks</h2>

      <div className="task-form">
        <input
          type="text"
          placeholder="Task Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        >
          <option value="">Select Subject</option>

          {subjects.map((item) => (
            <option key={item.id}>{item.name}</option>
          ))}
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <button onClick={addTask}>Add Task</button>
      </div>
    </div>
  );
}

export default TaskForm;
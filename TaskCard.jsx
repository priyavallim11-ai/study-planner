import "../styles/Task.css";

function TaskCard({
  task,
  deleteTask,
  toggleComplete,
}) {
  return (
    <div className={`task-card ${task.completed ? "done" : ""}`}>
      <div>

        <h3>{task.title}</h3>

        <p>📚 {task.subject}</p>

        <p>📅 {task.date}</p>

        <p>
          Priority :
          <span className={task.priority.toLowerCase()}>
            {" "}
            {task.priority}
          </span>
        </p>

      </div>

      <div className="task-buttons">

        <button
          className="complete-btn"
          onClick={() => toggleComplete(task.id)}
        >
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default TaskCard;
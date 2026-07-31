import TaskCard from "./TaskCard";

function TaskList({ tasks, setTasks }) {
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Empty State
  if (tasks.length === 0) {
    return (
      <div className="empty">
        <h2>📚</h2>
        <h3>No Tasks Found</h3>
        <p>Add your first study task.</p>
      </div>
    );
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
        />
      ))}
    </div>
  );
}

export default TaskList;
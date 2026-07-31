import "../styles/Statistics.css";

function Statistics({ statistics }) {

  const percentage =
    statistics.totalTasks === 0
      ? 0
      : Math.round(
          (statistics.completedTasks / statistics.totalTasks) * 100
        );

  return (
    <div className="statistics">

      <h2>📊 Study Statistics</h2>

      <div className="stats-grid">

        <div className="stat-box">
          <h3>{statistics.totalSubjects}</h3>
          <p>Subjects</p>
        </div>

        <div className="stat-box">
          <h3>{statistics.totalTasks}</h3>
          <p>Tasks</p>
        </div>

        <div className="stat-box">
          <h3>{statistics.completedTasks}</h3>
          <p>Completed</p>
        </div>

        <div className="stat-box">
          <h3>{statistics.pendingTasks}</h3>
          <p>Pending</p>
        </div>

      </div>

      <h3>Completion : {percentage}%</h3>

    </div>
  );
}

export default Statistics;
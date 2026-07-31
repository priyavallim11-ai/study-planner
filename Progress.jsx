import "../styles/Progress.css";

function Progress({ total, completed }) {

  const percentage =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="progress-container">

      <h2>📈 Study Progress</h2>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <p>{percentage}% Completed</p>

    </div>
  );
}

export default Progress;
import "../styles/Upcoming.css";

function UpcomingTasks({ tasks }) {

  const upcoming = [...tasks]
    .filter(task => !task.completed)
    .sort((a,b)=>new Date(a.date)-new Date(b.date))
    .slice(0,5);

  return (
    <div className="upcoming">

      <h2>📅 Upcoming Deadlines</h2>

      {
        upcoming.length===0
        ?
        <p>No upcoming tasks.</p>
        :
        upcoming.map(task=>(
          <div
            className="upcoming-item"
            key={task.id}
          >
            <strong>{task.title}</strong>

            <span>{task.subject}</span>

            <span>{task.date}</span>
          </div>
        ))
      }

    </div>
  );
}

export default UpcomingTasks;
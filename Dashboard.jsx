import { useState, useEffect, useMemo } from "react";
import {
  loadSubjects,
  loadTasks,
  saveSubjects,
  saveTasks,
} from "../utils/storage";
import Goal from "./Goal";
import "../styles/Dashboard.css";
import SubjectForm from "./SubjectForm";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import Progress from "./Progress";
import SearchBar from "./SearchBar";
import "../styles/Search.css";
import Filter from "./Filter";
import Quote from "./Quote";
import UpcomingTasks from "./UpcomingTasks";
import StudyCalendar from "./Calendar";
import Statistics from "./Statistics";

function Dashboard() {
  const [subjects, setSubjects] = useState(loadSubjects());
  const [tasks, setTasks] = useState(loadTasks());
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState({
  subject: "All",
  status: "All",
});

  useEffect(() => {
    saveSubjects(subjects);
  }, [subjects]);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const statistics = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;

    return {
      totalSubjects: subjects.length,
      totalTasks: tasks.length,
      completedTasks: completed,
      pendingTasks: tasks.length - completed,
    };
  }, [subjects, tasks]);

 const filteredTasks = tasks.filter((task) => {

  const searchMatch =
    task.title.toLowerCase().includes(search.toLowerCase());

  const subjectMatch =
    filter.subject === "All" ||
    task.subject === filter.subject;

  const statusMatch =
    filter.status === "All" ||
    (filter.status === "Completed" && task.completed) ||
    (filter.status === "Pending" && !task.completed);

  return searchMatch && subjectMatch && statusMatch;

});

  return (
    <div className="dashboard">
      <h1>Welcome Back 👋</h1>
      <p>Stay focused and complete your study goals.</p>

      <div className="cards">
        <div className="card">
          <h2>📚</h2>
          <h3>{statistics.totalSubjects}</h3>
          <p>Total Subjects</p>
        </div>

        <div className="card">
          <h2>📝</h2>
          <h3>{statistics.totalTasks}</h3>
          <p>Total Tasks</p>
        </div>

        <div className="card">
          <h2>✅</h2>
          <h3>{statistics.completedTasks}</h3>
          <p>Completed</p>
        </div>

        <div className="card">
          <h2>⏳</h2>
          <h3>{statistics.pendingTasks}</h3>
          <p>Pending</p>
        </div>
      </div>

      <div className="summary">

<h2>Today's Progress</h2>

<p>

You have completed

<strong>

{statistics.completedTasks}

</strong>

out of

<strong>

{statistics.totalTasks}

</strong>

tasks.

</p>

</div>
<Statistics statistics={statistics}/>
<Goal
completed={statistics.completedTasks}
/>

      <SubjectForm
        subjects={subjects}
        setSubjects={setSubjects}
      />

      <TaskForm
        subjects={subjects}
        tasks={tasks}
        setTasks={setTasks}
      />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <Filter
    filter={filter}
    setFilter={setFilter}
    subjects={subjects}
/>

      <TaskList
        tasks={filteredTasks}
        setTasks={setTasks}
      />

      <Progress
        total={statistics.totalTasks}
        completed={statistics.completedTasks}
      />

      <UpcomingTasks tasks={tasks}/>

      <StudyCalendar/>

<Quote/>

    </div>
  );
}

export default Dashboard;
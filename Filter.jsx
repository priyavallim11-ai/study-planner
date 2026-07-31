import "../styles/Filter.css";

function Filter({ filter, setFilter, subjects }) {
  return (
    <div className="filter-container">

      <select
        value={filter.subject}
        onChange={(e) =>
          setFilter({ ...filter, subject: e.target.value })
        }
      >
        <option value="All">All Subjects</option>

        {subjects.map((item) => (
          <option key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>

      <select
        value={filter.status}
        onChange={(e) =>
          setFilter({ ...filter, status: e.target.value })
        }
      >
        <option value="All">All Status</option>
        <option value="Completed">Completed</option>
        <option value="Pending">Pending</option>
      </select>

    </div>
  );
}

export default Filter;
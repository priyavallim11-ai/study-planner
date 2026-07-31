import "../styles/Navbar.css";
import ThemeToggle from "./ThemeToggle";

function Navbar() {

  const today = new Date();

  const date = today.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <nav className="navbar">

      <div className="logo">
        📚 Study Planner Pro
       

      </div>

      <div className="date">
        {date}
      </div>

      <div className="nav-right">
        <ThemeToggle />

        <div className="profile">
          👤 Student
        </div>
      </div>

    </nav>
  );
}

export default Navbar;
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import "./App.css";
import { useTheme } from "./context/ThemeContext";
import Footer from "./components/Footer";

function App() {

  const { darkMode } = useTheme();

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar />
      <Dashboard />
      <Footer/>
    </div>
  );
}

export default App;
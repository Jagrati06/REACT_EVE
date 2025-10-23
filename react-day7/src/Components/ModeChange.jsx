import { useState } from "react";
import "./ModeChange.css";

function ModeChange() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`mode-container ${darkMode ? "dark" : "light"}`}>
      <button className="toggle-button" onClick={() => setDarkMode(!darkMode)}>
        Switch to {darkMode ? "Light" : "Dark"} Mode
      </button>

      <h1>{darkMode ? "Dark Mode Enabled 🌙" : "Light Mode Enabled ☀️"}</h1>
      
    </div>
  );
}

export default ModeChange;
  
import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Sidebar() {
  const { dark, toggleTheme } = useContext(ThemeContext);

  const linkStyle = {
    display: "block",
    padding: "12px 20px",
    color: "white",
    textDecoration: "none",
    cursor: "pointer"
  };

  return (
    <div
      style={{
        width: "220px",
        background: "#020617",
        minHeight: "100vh",
        position: "fixed",
        left: 0,
        top: 0
      }}
    >
      <h2 style={{ padding: "20px", color: "white" }}>LifeOS</h2>

      <NavLink to="/dashboard" style={linkStyle}>
        Dashboard
      </NavLink>

      <NavLink to="/daily" style={linkStyle}>
        Daily Tracker
      </NavLink>

      <NavLink to="/monthly" style={linkStyle}>
        Monthly Tracker
      </NavLink>

      <button
        onClick={toggleTheme}
        style={{
          margin: "20px",
          padding: "10px",
          cursor: "pointer"
        }}
      >
        Toggle Theme
      </button>
    </div>
  );
}

export default Sidebar;
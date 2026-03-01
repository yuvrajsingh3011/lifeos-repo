import Sidebar from "./Sidebar";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Layout({ children }) {

  const { dark } = useContext(ThemeContext);

  return (
    <div style={{
      display: "flex",
      background: dark ? "#020617" : "#f1f5f9",
      minHeight: "100vh",
      color: dark ? "white" : "black"
    }}>
      <Sidebar />

      <div style={{
        marginLeft: "240px",
        padding: "30px",
        width: "100%"
      }}>
        {children}
      </div>
    </div>
  );
}

export default Layout;
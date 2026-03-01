import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {

  const [name, setName] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = () => {

    if (!name.trim()) return;

    login(name);

    navigate("/dashboard");
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#020617",
        color: "white",
        flexDirection: "column",
        gap: "20px"
      }}
    >
      <h1>LifeOS Login</h1>

      <input
        type="text"
        placeholder="Enter Username"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          padding: "10px",
          width: "250px"
        }}
      />

      <button
        onClick={handleLogin}
        style={{
          padding: "10px 20px",
          background: "#4f46e5",
          border: "none",
          color: "white",
          cursor: "pointer"
        }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;
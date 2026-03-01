import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";
import Layout from "../components/Layout";

function DailyTracker() {
  const { tasks, addTask, deleteTask, toggleTask } =
    useContext(TaskContext);

  const [task, setTask] = useState("");

  const handleAdd = () => {
    addTask(task);
    setTask("");
  };

  return (
    <Layout>
      <h2>Daily Tracker</h2>

      {/* INPUT */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          value={task}
          placeholder="Add task..."
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAdd();
          }}
          style={{ padding: "8px", width: "250px" }}
        />

        <button
          onClick={handleAdd}
          style={{
            padding: "8px 12px",
            background: "#4f46e5",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Add
        </button>
      </div>

      {/* TASK LIST */}
      <div style={{ marginTop: "20px" }}>
        {tasks.map((t, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "#0f172a",
              color: "white",
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "6px"
            }}
          >
            <div>
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleTask(i)}
              />

              <span
                style={{
                  marginLeft: "10px",
                  textDecoration: t.done
                    ? "line-through"
                    : "none"
                }}
              >
                {t.text}
              </span>
            </div>

            <button
              onClick={() => deleteTask(i)}
              style={{
                background: "#ef4444",
                border: "none",
                color: "white",
                padding: "5px 10px",
                cursor: "pointer",
                borderRadius: "4px"
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </Layout>
  );
}

export default DailyTracker;
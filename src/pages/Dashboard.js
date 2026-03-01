import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import Layout from "../components/Layout";

function Dashboard() {

  const {
    tasks,
    streak,
    productivityScore
  } = useContext(TaskContext);

  /* ===== STATS ===== */

  const total = tasks.length;
  const completed = tasks.filter(t => t.done).length;
  const pending = total - completed;

  const progress =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <Layout>

      <h2>Dashboard</h2>

      {/* ===== STAT CARDS ===== */}
      <div style={{
        display: "flex",
        gap: "20px",
        marginTop: "20px",
        flexWrap: "wrap"
      }}>
        <Card title="Total Tasks" value={total} />
        <Card title="Completed" value={completed} />
        <Card title="Pending" value={pending} />
      </div>

      {/* ===== PROGRESS BAR ===== */}
      <div style={{ marginTop: "30px" }}>
        <h3>Progress: {progress}%</h3>

        <div style={{
          height: "12px",
          background: "#1e293b",
          borderRadius: "6px",
          overflow: "hidden",
          width: "400px"
        }}>
          <div style={{
            width: `${progress}%`,
            height: "100%",
            background: "#22c55e"
          }} />
        </div>
      </div>

      {/* ===== STREAK ===== */}
      <div style={{ marginTop: "40px" }}>
        <h2>🔥 {streak} Day Streak</h2>
      </div>

      {/* ===== PRODUCTIVITY SCORE ===== */}
      <div style={{ marginTop: "30px" }}>
        <h2>⭐ Productivity Score: {productivityScore()}%</h2>

        <p>
          {productivityScore() > 75
            ? "Excellent consistency 🔥"
            : productivityScore() > 40
            ? "Good progress 👍"
            : "Time to focus 💪"}
        </p>
      </div>

    </Layout>
  );
}

/* ===== CARD COMPONENT ===== */

function Card({ title, value }) {
  return (
    <div style={{
      background: "#0f172a",
      color: "white",
      padding: "20px",
      borderRadius: "10px",
      minWidth: "150px",
      textAlign: "center"
    }}>
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
}

export default Dashboard;
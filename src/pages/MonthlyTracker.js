import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import Layout from "../components/Layout";

function MonthlyTracker() {

  const { history } = useContext(TaskContext);

  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  const monthPrefix =
    new Date().toISOString().slice(0, 7);

  return (
    <Layout>

      <h2>Monthly Productivity</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7,1fr)",
          gap: "10px",
          marginTop: "20px"
        }}
      >
        {days.map(day => {

          const date =
            `${monthPrefix}-${String(day).padStart(2,"0")}`;

          const completed = history[date];

          return (
            <div
              key={day}
              style={{
                height: "60px",
                borderRadius: "6px",
                background:
                  completed ? "#22c55e" : "#1e293b",
                color: "white",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontWeight: "bold"
              }}
            >
              {day}
            </div>
          );
        })}
      </div>

    </Layout>
  );
}

export default MonthlyTracker;
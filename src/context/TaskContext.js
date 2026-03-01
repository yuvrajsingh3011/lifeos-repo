import { createContext, useState, useEffect } from "react";

export const TaskContext = createContext();

export function TaskProvider({ children }) {

  /* ================= TASKS ================= */

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  /* ================= STREAK ================= */

  const [streak, setStreak] = useState(() => {
    return Number(localStorage.getItem("streak")) || 0;
  });

  /* ================= MONTH HISTORY ================= */

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("history");
    return saved ? JSON.parse(saved) : {};
  });

  /* ================= SAVE DATA ================= */

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("streak", streak);
  }, [streak]);

  useEffect(() => {
    localStorage.setItem("history", JSON.stringify(history));
  }, [history]);

  /* ================= TASK ACTIONS ================= */

  const addTask = (text) => {
    if (!text.trim()) return;

    setTasks([...tasks, { text, done: false }]);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  /* ================= STREAK + HISTORY LOGIC ================= */

  useEffect(() => {

    if (tasks.length === 0) return;

    const allCompleted = tasks.every(t => t.done);
    const today = new Date().toISOString().slice(0, 10);

    if (allCompleted) {

      setHistory(prev => ({
        ...prev,
        [today]: true
      }));

      setStreak(prev => prev + 1);
    }

  }, [tasks]);

  /* ================= PRODUCTIVITY SCORE ================= */

  const productivityScore = () => {

    if (tasks.length === 0) return 0;

    const completed = tasks.filter(t => t.done).length;

    let score = (completed / tasks.length) * 80;
    score += Math.min(streak * 2, 20);

    return Math.round(score);
  };

  /* ================= PROVIDER ================= */

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        deleteTask,
        toggleTask,
        streak,
        history,
        productivityScore
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}
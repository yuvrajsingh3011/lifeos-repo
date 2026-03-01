import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { TaskProvider } from "./context/TaskContext";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider, AuthContext } from "./context/AuthContext";

import Dashboard from "./pages/Dashboard";
import DailyTracker from "./pages/DailyTracker";
import MonthlyTracker from "./pages/MonthlyTracker";
import Login from "./pages/Login";

import { useContext } from "react";

/* ========= PROTECTED ROUTE ========= */

function ProtectedRoute({ children }) {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
}

/* ========= APP ========= */

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <TaskProvider>

          <BrowserRouter>
            <Routes>

              {/* Login */}
              <Route path="/login" element={<Login />} />

              {/* Protected Pages */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/daily"
                element={
                  <ProtectedRoute>
                    <DailyTracker />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/monthly"
                element={
                  <ProtectedRoute>
                    <MonthlyTracker />
                  </ProtectedRoute>
                }
              />

              {/* Default */}
              <Route path="*" element={<Navigate to="/login" />} />

            </Routes>
          </BrowserRouter>

        </TaskProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
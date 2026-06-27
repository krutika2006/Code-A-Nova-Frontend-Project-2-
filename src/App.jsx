import { useState, useEffect } from "react";
import { DndContext } from "@dnd-kit/core";
import useTaskStore from "./store/taskStore";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import KanbanBoard from "./components/KanbanBoard";
import Analytics from "./components/Analytics";
import TaskModal from "./components/TaskModal";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  // NEW
  const [editTaskData, setEditTaskData] = useState(null);
  const [editColumn, setEditColumn] = useState("");

  const moveTask = useTaskStore((state) => state.moveTask);
  const tasks = useTaskStore((state) => state.tasks);

  const notifications =
    useTaskStore((state) => state.notifications) || [];

  const clearNotifications =
    useTaskStore((state) => state.clearNotifications);

  const latestNotification =
    notifications.length > 0
      ? notifications[notifications.length - 1]
      : "";

  useEffect(() => {
    if (latestNotification) {
      const timer = setTimeout(() => {
        clearNotifications();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [latestNotification, clearNotifications]);

  const totalTasks =
    tasks.todo.length +
    tasks.progress.length +
    tasks.review.length +
    tasks.done.length;

  const completedTasks = tasks.done.length;

  const completionPercentage =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  // NEW
  const handleEditTask = (task, column) => {
    setEditTaskData(task);
    setEditColumn(column);
    setOpen(true);
  };

  const handleDragEnd = (event) => {
  const { active, over } = event;

  if (!over) return;

  const activeData = active.data.current;

  if (!activeData) return;

  const { task, columnId } = activeData;

  if (columnId !== over.id) {
    moveTask(columnId, over.id, task);
  }
};
    

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div
  style={{
    display: "flex",
    width: "100%",
    minHeight: "100vh",
    background: darkMode ? "#0f172a" : "#f1f5f9",
    color: darkMode ? "white" : "black",
    transition: "0.3s",
    overflowX: "hidden",
  }}
>
        <Sidebar />

        <div
  style={{
    flex: 1,
    minWidth: 0,
    width: "100%",
    padding: "25px",
    boxSizing: "border-box",
    overflowX: "hidden",
  }}
>
          {/* Toast Notification */}
          {latestNotification && (
            <div
              style={{
                position: "fixed",
                top: "20px",
                right: "20px",
                background: darkMode
                  ? "#1e293b"
                  : "#ffffff",
                color: darkMode
                  ? "#f8fafc"
                  : "#0f172a",
                padding: "15px 20px",
                borderRadius: "12px",
                boxShadow:
                  "0 6px 20px rgba(0,0,0,0.15)",
                zIndex: 9999,
                fontWeight: "600",
              }}
            >
              {latestNotification}
            </div>
          )}

          <Header
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            search={search}
            setSearch={setSearch}
            setOpen={setOpen}
          />

          {/* Welcome Banner */}
          <div
            style={{
              background:
                "linear-gradient(135deg,#2563eb,#4f46e5,#7c3aed)",
              color: "white",
              padding: "25px",
              borderRadius: "18px",
              marginBottom: "25px",
              boxShadow:
                "0 10px 25px rgba(0,0,0,0.15)",
            }}
          >
            <h2
              style={{
                margin: 0,
                marginBottom: "10px",
              }}
            >
              👋 Welcome Back, Krutika!
            </h2>

            <p
              style={{
                margin: 0,
                fontSize: "16px",
                lineHeight: "1.6",
              }}
            >
              Manage tasks, track team performance,
              monitor deadlines, and boost
              productivity from one smart dashboard.
            </p>
          </div>

          <StatsCards />

          {/* Completion */}
          <div
            style={{
              background: darkMode
                ? "#1e293b"
                : "#ffffff",
              padding: "25px",
              borderRadius: "18px",
              marginTop: "25px",
              boxShadow:
                "0 4px 12px rgba(0,0,0,0.08)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "12px",
                fontWeight: "700",
                fontSize: "18px",
              }}
            >
              <span>📈 Dashboard Completion</span>
              <span>{completionPercentage}%</span>
            </div>

            <div
              style={{
                width: "100%",
                height: "14px",
                background: "#e2e8f0",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${completionPercentage}%`,
                  height: "100%",
                  background:
                    "linear-gradient(90deg,#22c55e,#16a34a)",
                  borderRadius: "10px",
                  transition: "0.5s",
                }}
              />
            </div>

            <p
              style={{
                marginTop: "12px",
                color: darkMode
                  ? "#cbd5e1"
                  : "#475569",
                fontWeight: "600",
              }}
            >
              {completedTasks} of {totalTasks} tasks
              completed
            </p>
          </div>

          <div style={{ marginTop: "25px" }}>
            <KanbanBoard
              search={search}
              onEditTask={handleEditTask}
            />
          </div>

          <div style={{ marginTop: "25px" }}>
            <Analytics darkMode={darkMode} />
          </div>

          <TaskModal
            open={open}
            setOpen={setOpen}
            editTaskData={editTaskData}
            editColumn={editColumn}
            setEditTaskData={setEditTaskData}
          />

          <footer
            style={{
              textAlign: "center",
              marginTop: "40px",
              padding: "20px",
              color: darkMode
                ? "#cbd5e1"
                : "#64748b",
              fontWeight: "500",
              borderTop: "1px solid #dbeafe",
            }}
          >
            © 2026 TaskFlow — Smart Project Management
            Dashboard
            <br />
            Developed with React, Zustand & Recharts
            by <strong>Krutika Tabhane</strong>
          </footer>
        </div>
      </div>
    </DndContext>
  );
}

export default App;
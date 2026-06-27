import { useState } from "react";
import useTaskStore from "../store/taskStore";

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");
  const [open, setOpen] = useState(false);

  const tasks = useTaskStore((state) => state.tasks);

  const isMobile = window.innerWidth < 768;

  const menuStyle = (name) => ({
    padding: "12px 15px",
    borderRadius: "12px",
    marginBottom: "10px",
    cursor: "pointer",
    background:
      active === name ? "#2563eb" : "transparent",
    transition: "0.3s",
    fontWeight: "600",
  });

  return (
    <>
      {/* Mobile Menu Button */}
      {isMobile && (
        <button
          onClick={() => setOpen(!open)}
          style={{
            position: "fixed",
            top: "15px",
            left: "15px",
            zIndex: 1000,
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "10px",
            padding: "10px 15px",
            cursor: "pointer",
          }}
        >
          ☰
        </button>
      )}

      <div
        style={{
          width: "260px",
          background: "#071330",
          color: "white",
          padding: "20px",
          minHeight: "100vh",
          boxSizing: "border-box",

          position: isMobile ? "fixed" : "relative",
          left: isMobile
            ? open
              ? "0"
              : "-280px"
            : "0",

          top: 0,
          zIndex: 999,
          transition: "0.3s",
        }}
      >
        {/* Logo */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "30px",
            paddingBottom: "20px",
            borderBottom: "1px solid #1e293b",
          }}
        >
          <h1
            style={{
              color: "#3b82f6",
              fontWeight: "800",
              marginBottom: "5px",
            }}
          >
            🚀 TaskFlow
          </h1>

          <p
            style={{
              color: "#94a3b8",
              fontSize: "14px",
            }}
          >
            Smart Workspace
          </p>
        </div>

        {/* Navigation */}
        <div
          style={menuStyle("Dashboard")}
          onClick={() => setActive("Dashboard")}
        >
          🏠 Dashboard
        </div>

        <div
          style={menuStyle("Todo")}
          onClick={() => setActive("Todo")}
        >
          📌 To Do ({tasks.todo.length})
        </div>

        <div
          style={menuStyle("Progress")}
          onClick={() => setActive("Progress")}
        >
          ⚡ In Progress ({tasks.progress.length})
        </div>

        <div
          style={menuStyle("Review")}
          onClick={() => setActive("Review")}
        >
          🔍 Review ({tasks.review.length})
        </div>

        <div
          style={menuStyle("Done")}
          onClick={() => setActive("Done")}
        >
          ✅ Done ({tasks.done.length})
        </div>

        <div
          style={menuStyle("Analytics")}
          onClick={() => setActive("Analytics")}
        >
          📊 Analytics
        </div>

        <div
          style={menuStyle("Team")}
          onClick={() => setActive("Team")}
        >
          👥 Team
        </div>

        <div
          style={menuStyle("Settings")}
          onClick={() => setActive("Settings")}
        >
          ⚙️ Settings
        </div>

        {/* Quick Stats */}
        <div
          style={{
            marginTop: "40px",
            padding: "15px",
            background: "#0f172a",
            borderRadius: "12px",
          }}
        >
          <h4 style={{ marginTop: 0 }}>
            📈 Quick Stats
          </h4>

          <p>Total Tasks:</p>

          <strong>
            {tasks.todo.length +
              tasks.progress.length +
              tasks.review.length +
              tasks.done.length}
          </strong>
        </div>
      </div>
    </>
  );
}
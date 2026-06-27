import { useState } from "react";
import useTaskStore from "../store/taskStore";

export default function Header({
  darkMode,
  setDarkMode,
  search,
  setSearch,
  setOpen,
}) {
  const isMobile = window.innerWidth < 768;

  const exportTasks = useTaskStore((state) => state.exportTasks);

  const notifications =
    useTaskStore((state) => state.notifications) || [];

  const [showNotifications, setShowNotifications] =
    useState(false);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: isMobile ? "flex-start" : "center",
        flexWrap: "wrap",
        gap: "20px",
        marginBottom: "25px",
      }}
    >
      {/* Logo */}
      <div>
        <h1
          style={{
            fontSize: isMobile ? "34px" : "48px",
            margin: 0,
            fontWeight: "800",
            color: "#2563eb",
          }}
        >
          🚀 TaskFlow
        </h1>

        <h2
          style={{
            marginTop: "10px",
            fontSize: isMobile ? "16px" : "22px",
            color: darkMode ? "#e2e8f0" : "#334155",
          }}
        >
          Smart Project Management Dashboard
        </h2>
      </div>

      {/* Actions */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          alignItems: "center",
          flexWrap: "wrap",
          width: isMobile ? "100%" : "auto",
        }}
      >
        {/* Search */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks..."
          style={{
            padding: "12px",
            width: isMobile ? "100%" : "250px",
            borderRadius: "12px",
            border: "1px solid #d1d5db",
            outline: "none",
          }}
        />

        {/* Add Task */}
        <button
          onClick={() => setOpen(true)}
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          + Add Task
        </button>

        {/* Export */}
        <button
          onClick={exportTasks}
          style={{
            background: "#22c55e",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          📄 Export
        </button>

        {/* Notifications */}
        <div
          style={{
            position: "relative",
            cursor: "pointer",
          }}
        >
          <div
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
            style={{
              fontSize: "24px",
            }}
          >
            🔔
          </div>

          {notifications.length > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-5px",
                right: "-5px",
                background: "#ef4444",
                color: "white",
                borderRadius: "50%",
                width: "18px",
                height: "18px",
                fontSize: "11px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "700",
              }}
            >
              {notifications.length}
            </span>
          )}

          {showNotifications && (
            <div
              style={{
                position: "absolute",
                top: "35px",
                right: 0,
                width: "300px",
                maxHeight: "300px",
                overflowY: "auto",
                background: darkMode
                  ? "#1e293b"
                  : "#ffffff",
                borderRadius: "12px",
                padding: "12px",
                boxShadow:
                  "0 5px 20px rgba(0,0,0,0.15)",
                zIndex: 999,
              }}
            >
              <h4
                style={{
                  marginTop: 0,
                  color: darkMode
                    ? "#f8fafc"
                    : "#0f172a",
                }}
              >
                Notifications
              </h4>

              {notifications.length === 0 ? (
                <p>No Notifications</p>
              ) : (
                notifications
                  .slice()
                  .reverse()
                  .map((note, index) => (
                    <div
                      key={index}
                      style={{
                        padding: "8px 0",
                        borderBottom:
                          "1px solid #e2e8f0",
                        fontSize: "14px",
                        color: darkMode
                          ? "#f8fafc"
                          : "#0f172a",
                      }}
                    >
                      {note}
                    </div>
                  ))
              )}
            </div>
          )}
        </div>

        {/* Dark Mode */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            background: darkMode
              ? "#f8fafc"
              : "#0f172a",
            color: darkMode
              ? "#0f172a"
              : "#ffffff",
            border: "none",
            padding: "12px 20px",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>

        {/* User Profile */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "10px 15px",
            background: darkMode
              ? "#1e293b"
              : "#ffffff",
            borderRadius: "12px",
            boxShadow:
              "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <div style={{ fontSize: "28px" }}>👩</div>

          <div>
            <div
              style={{
                fontWeight: "700",
                color: darkMode
                  ? "#f8fafc"
                  : "#0f172a",
              }}
            >
              Krutika Tabhane
            </div>

            <div
              style={{
                fontSize: "12px",
                color: "#64748b",
              }}
            >
              Admin
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
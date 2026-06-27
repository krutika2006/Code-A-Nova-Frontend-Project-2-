import { useState, useEffect } from "react";
import useTaskStore from "../store/taskStore";

function TaskModal({
  open,
  setOpen,
  editTaskData,
  editColumn,
  setEditTaskData,
}) {
  const addTask = useTaskStore((state) => state.addTask);
  const editTask = useTaskStore((state) => state.editTask);

  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (editTaskData) {
      setTask(editTaskData.title);
      setPriority(editTaskData.priority);
      setDueDate(editTaskData.dueDate || "");
    } else {
      setTask("");
      setPriority("Medium");
      setDueDate("");
    }
  }, [editTaskData, open]);

  if (!open) return null;

  const handleSave = () => {
    if (!task.trim()) return;

    if (editTaskData) {
      editTask(editColumn, {
        ...editTaskData,
        title: task,
        priority,
        dueDate,
      });

      setEditTaskData(null);
    } else {
      addTask("todo", {
        title: task,
        priority,
        dueDate,
      });
    }

    setTask("");
    setPriority("Medium");
    setDueDate("");
    setOpen(false);
  };

  const handleClose = () => {
    setTask("");
    setPriority("Medium");
    setDueDate("");

    if (setEditTaskData) {
      setEditTaskData(null);
    }

    setOpen(false);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999,
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "15px",
          width: "400px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        <h2>
          {editTaskData ? "✏️ Edit Task" : "➕ Add New Task"}
        </h2>

        <input
          type="text"
          placeholder="Task Name"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
            border: "1px solid #d1d5db",
          }}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
            border: "1px solid #d1d5db",
          }}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1px solid #d1d5db",
          }}
        />

        <div
          style={{
            display: "flex",
            gap: "10px",
          }}
        >
          <button
            onClick={handleSave}
            style={{
              flex: 1,
              padding: "12px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            {editTaskData ? "Update Task" : "Save Task"}
          </button>

          <button
            onClick={handleClose}
            style={{
              flex: 1,
              padding: "12px",
              background: "#e5e7eb",
              color: "#111827",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskModal;
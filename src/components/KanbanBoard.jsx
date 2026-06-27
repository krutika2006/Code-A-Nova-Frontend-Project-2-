import { useDroppable, useDraggable } from "@dnd-kit/core";
import useTaskStore from "../store/taskStore";
function KanbanBoard({
  search = "",
  onEditTask,
}) {
  const tasks = useTaskStore((state) => state.tasks);

  const filterTasks = (taskList) =>
    taskList.filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );

  return (
   <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
    marginTop: "30px",
    width: "100%",
    alignItems: "start",
  }}
>
      <Column
  id="todo"
  title={`📌 To Do (${tasks.todo.length})`}
  tasks={filterTasks(tasks.todo)}
  onEditTask={onEditTask}
/>

      <Column
  id="progress"
  title={`⚡ In Progress (${tasks.progress.length})`}
  tasks={filterTasks(tasks.progress)}
  onEditTask={onEditTask}
/>

     <Column
  id="review"
  title={`🔍 Review (${tasks.review.length})`}
  tasks={filterTasks(tasks.review)}
  onEditTask={onEditTask}
/>
      <Column
  id="done"
  title={`✅ Done (${tasks.done.length})`}
  tasks={filterTasks(tasks.done)}
  onEditTask={onEditTask}
/>
    </div>
  );
}

function Column({
  id,
  title,
  tasks,
  onEditTask,
})  {
  const { setNodeRef, isOver } = useDroppable({
    id,
  });

  return (
    <div
      ref={setNodeRef}
      style={{
  background: isOver ? "#dbeafe" : "#ffffff",
  padding: "20px",
  borderRadius: "16px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  minHeight: "250px",
  transition: "0.3s",
  minWidth: 0,
  overflow: "hidden",
  border: isOver
    ? "2px dashed #2563eb"
    : "2px solid transparent",
}}
    >
      <h3
        style={{
          color: "#ffffff",
          padding: "12px",
          borderRadius: "10px",
          background:
            title.includes("To Do")
              ? "#3b82f6"
              : title.includes("In Progress")
              ? "#f59e0b"
              : title.includes("Review")
              ? "#8b5cf6"
              : "#22c55e",
        }}
      >
        {title}
      </h3>

      {tasks.map((task) => (
        <TaskCard
  key={task.id}
  task={task}
  columnId={id}
  onEditTask={onEditTask}
/>
      ))}
    </div>
  );
}

function TaskCard({
  task,
  columnId,
  onEditTask,
}) {
  const deleteTask = useTaskStore(
    (state) => state.deleteTask
  );

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
  id: task.id,
  data: {
    task,
    columnId,
  },
});
  const priorityColor =
    task.priority === "High"
      ? "#ef4444"
      : task.priority === "Medium"
      ? "#f59e0b"
      : "#22c55e";

  const today = new Date();
  const dueDate = task.dueDate
    ? new Date(task.dueDate)
    : null;

  let warningText = "";
  let warningColor = "";

  if (dueDate) {
    const diffTime = dueDate - today;
    const diffDays = Math.ceil(
      diffTime / (1000 * 60 * 60 * 24)
    );

    if (diffDays < 0) {
      warningText = "🔴 Overdue";
      warningColor = "#ef4444";
    } else if (diffDays === 0) {
      warningText = "🟡 Due Today";
      warningColor = "#eab308";
    } else if (diffDays <= 3) {
      warningText = `🟠 Due in ${diffDays} day${
        diffDays > 1 ? "s" : ""
      }`;
      warningColor = "#f97316";
    }
  }

  const style = {
    background: "#f8fafc",
    padding: "14px",
    marginTop: "12px",
    borderRadius: "12px",
    cursor: isDragging ? "grabbing" : "grab",
    color: "#0f172a",
    border:
      warningText === "🔴 Overdue"
        ? "2px solid #ef4444"
        : "1px solid #e2e8f0",
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    transition: isDragging
      ? "none"
      : "all 0.3s ease",
    opacity: isDragging ? 0.6 : 1,
    boxShadow: isDragging
      ? "0 10px 25px rgba(37,99,235,0.35)"
      : "0 2px 6px rgba(0,0,0,0.08)",
    scale: isDragging ? "1.05" : "1",
  };

  return (
   <div
  ref={setNodeRef}
  style={style}
>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
       <strong
  {...listeners}
  {...attributes}
  style={{
    cursor: isDragging ? "grabbing" : "grab",
    flex: 1,
  }}
>
  {task.title}
</strong>
        <div
  style={{
    display: "flex",
    gap: "8px",
  }}
>
  <button
    onClick={(e) => {
      e.stopPropagation();
      onEditTask(task, columnId);
    }}
    style={{
      border: "none",
      background: "transparent",
      cursor: "pointer",
      fontSize: "16px",
    }}
  >
    ✏️
  </button>

  <button
    onClick={(e) => {
      e.stopPropagation();
      deleteTask(columnId, task.id);
    }}
    style={{
      border: "none",
      background: "transparent",
      cursor: "pointer",
      fontSize: "16px",
    }}
  >
    🗑️
  </button>
</div>
      </div>

      <div
        style={{
          marginTop: "10px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            background: priorityColor,
            color: "white",
            padding: "4px 10px",
            borderRadius: "20px",
            fontSize: "12px",
            fontWeight: "600",
          }}
        >
          {task.priority || "Medium"}
        </span>

        <span
          style={{
            fontSize: "12px",
            color: "#64748b",
          }}
        >
          📅 {task.dueDate || "No Date"}
        </span>
      </div>

      {warningText && (
        <div
          style={{
            marginTop: "10px",
            fontSize: "12px",
            fontWeight: "700",
            color: warningColor,
          }}
        >
          {warningText}
        </div>
      )}
    </div>
  );
}

export default KanbanBoard;
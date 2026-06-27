import useTaskStore from "../store/taskStore";

function StatsCards() {
  const tasks = useTaskStore((state) => state.tasks);

  const totalTasks =
    tasks.todo.length +
    tasks.progress.length +
    tasks.review.length +
    tasks.done.length;

  const completedTasks = tasks.done.length;

  const inProgressTasks = tasks.progress.length;

  const overdueTasks = Object.values(tasks)
    .flat()
    .filter(
      (task) =>
        task.dueDate &&
        new Date(task.dueDate) < new Date() &&
        !tasks.done.some((t) => t.id === task.id)
    ).length;

  const cardStyle = {
    color: "white",
    padding: "20px",
    borderRadius: "16px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          window.innerWidth < 768
            ? "1fr"
            : window.innerWidth < 1024
            ? "repeat(2,1fr)"
            : "repeat(4,1fr)",
        gap: "20px",
        marginTop: "20px",
      }}
    >
      <div style={{ ...cardStyle, background: "#3b82f6" }}>
        <h3>Total Tasks</h3>
        <h1>{totalTasks}</h1>
      </div>

      <div style={{ ...cardStyle, background: "#22c55e" }}>
        <h3>Completed</h3>
        <h1>{completedTasks}</h1>
      </div>

      <div style={{ ...cardStyle, background: "#f59e0b" }}>
        <h3>In Progress</h3>
        <h1>{inProgressTasks}</h1>
      </div>

      <div style={{ ...cardStyle, background: "#ef4444" }}>
        <h3>Overdue</h3>
        <h1>{overdueTasks}</h1>
      </div>
    </div>
  );
}

export default StatsCards;
import useTaskStore from "../store/taskStore";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#22c55e",
  "#f59e0b",
  "#3b82f6",
  "#8b5cf6",
];

export default function Analytics({ darkMode }) {
  const tasks = useTaskStore((state) => state.tasks);

  const completed = tasks.done.length;
  const inProgress = tasks.progress.length;
  const review = tasks.review.length;
  const todo = tasks.todo.length;

  const pieData = [
    { name: "Completed", value: completed },
    { name: "In Progress", value: inProgress },
    { name: "To Do", value: todo },
    { name: "Review", value: review },
  ];

  const barData = [
    { day: "To Do", tasks: todo },
    { day: "Progress", tasks: inProgress },
    { day: "Review", tasks: review },
    { day: "Done", tasks: completed },
  ];

  return (
    <div
      style={{
        marginTop: "30px",
      }}
    >
      {/* Charts */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
        }}
      >
        {/* Pie Chart */}
        <div
          style={{
            background: darkMode ? "#1e293b" : "#ffffff",
            padding: "20px",
            borderRadius: "15px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              marginBottom: "15px",
              color: darkMode ? "#f8fafc" : "#0f172a",
            }}
          >
            📊 Task Distribution
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={90}
                dataKey="value"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Progress */}
        <div
          style={{
            background: darkMode ? "#1e293b" : "#ffffff",
            padding: "20px",
            borderRadius: "15px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              marginBottom: "15px",
              color: darkMode ? "#f8fafc" : "#0f172a",
            }}
          >
            📈 Weekly Progress
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="day"
                stroke={darkMode ? "#f8fafc" : "#0f172a"}
              />

              <YAxis
                stroke={darkMode ? "#f8fafc" : "#0f172a"}
              />

              <Tooltip />

              <Bar
                dataKey="tasks"
                fill="#2563eb"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Project Progress */}
      <div
        style={{
          background: darkMode ? "#1e293b" : "#ffffff",
          padding: "25px",
          borderRadius: "15px",
          marginTop: "25px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            marginBottom: "25px",
            color: darkMode ? "#f8fafc" : "#0f172a",
          }}
        >
          📈 Project Progress
        </h2>

        <div style={{ marginBottom: "20px" }}>
          <p
            style={{
              color: darkMode ? "#f8fafc" : "#0f172a",
              fontWeight: "600",
            }}
          >
            <strong>Frontend Development</strong> — 85%
          </p>

          <progress
            value="85"
            max="100"
            style={{
              width: "100%",
              height: "12px",
            }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <p
            style={{
              color: darkMode ? "#f8fafc" : "#0f172a",
              fontWeight: "600",
            }}
          >
            <strong>Backend Integration</strong> — 60%
          </p>

          <progress
            value="60"
            max="100"
            style={{
              width: "100%",
              height: "12px",
            }}
          />
        </div>

        <div>
          <p
            style={{
              color: darkMode ? "#f8fafc" : "#0f172a",
              fontWeight: "600",
            }}
          >
            <strong>Testing</strong> — 40%
          </p>

          <progress
            value="40"
            max="100"
            style={{
              width: "100%",
              height: "12px",
            }}
          />
        </div>
      </div>
    </div>
  );
}
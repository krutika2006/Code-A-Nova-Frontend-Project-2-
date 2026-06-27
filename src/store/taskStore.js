import { create } from "zustand";

const savedTasks = JSON.parse(
  localStorage.getItem("taskflow-tasks")
);

const savedNotifications = JSON.parse(
  localStorage.getItem("taskflow-notifications")
) || [];

const savedActivity = JSON.parse(
  localStorage.getItem("taskflow-activity")
) || [];

const useTaskStore = create((set, get) => ({
  tasks: savedTasks || {
    todo: [
      {
        id: 1,
        title: "Design Landing Page",
        priority: "High",
        dueDate: "2026-06-30",
      },
      {
        id: 2,
        title: "Create Logo",
        priority: "Medium",
        dueDate: "2026-07-05",
      },
    ],

    progress: [
      {
        id: 3,
        title: "Dashboard UI",
        priority: "High",
        dueDate: "2026-06-28",
      },
    ],

    review: [
      {
        id: 4,
        title: "Client Feedback",
        priority: "Medium",
        dueDate: "2026-06-27",
      },
    ],

    done: [
      {
        id: 5,
        title: "Project Setup",
        priority: "Low",
        dueDate: "2026-06-20",
      },
    ],
  },

  notifications: savedNotifications,
  activityLog: savedActivity,

  addTask: (column, taskData) =>
    set((state) => {
      const newTask = {
        id: Date.now(),
        ...taskData,
      };

      const updatedTasks = {
        ...state.tasks,
        [column]: [...state.tasks[column], newTask],
      };

      const updatedNotifications = [
  `✅ Task "${newTask.title}" added`,
  ...state.notifications,
];
    

      const updatedActivity = [
        ...state.activityLog,
        `${new Date().toLocaleString()} - Created task "${newTask.title}"`,
      ];

      localStorage.setItem(
        "taskflow-tasks",
        JSON.stringify(updatedTasks)
      );

      localStorage.setItem(
        "taskflow-notifications",
        JSON.stringify(updatedNotifications)
      );

      localStorage.setItem(
        "taskflow-activity",
        JSON.stringify(updatedActivity)
      );

      return {
        tasks: updatedTasks,
        notifications: updatedNotifications,
        activityLog: updatedActivity,
      };
    }),

  moveTask: (fromColumn, toColumn, task) =>
    set((state) => {
      const updatedTasks = {
        ...state.tasks,

        [fromColumn]: state.tasks[fromColumn].filter(
          (t) => t.id !== task.id
        ),

        [toColumn]: [
          ...state.tasks[toColumn],
          task,
        ],
      };

      const updatedNotifications = [
        ...state.notifications,
        `📦 Task "${task.title}" moved to ${toColumn}`,
      ];

      const updatedActivity = [
        ...state.activityLog,
        `${new Date().toLocaleString()} - Moved "${task.title}" from ${fromColumn} to ${toColumn}`,
      ];

      localStorage.setItem(
        "taskflow-tasks",
        JSON.stringify(updatedTasks)
      );

      localStorage.setItem(
        "taskflow-notifications",
        JSON.stringify(updatedNotifications)
      );

      localStorage.setItem(
        "taskflow-activity",
        JSON.stringify(updatedActivity)
      );

      return {
        tasks: updatedTasks,
        notifications: updatedNotifications,
        activityLog: updatedActivity,
      };
    }),

  deleteTask: (column, taskId) =>
    set((state) => {
      const task = state.tasks[column].find(
        (t) => t.id === taskId
      );

      const updatedTasks = {
        ...state.tasks,
        [column]: state.tasks[column].filter(
          (task) => task.id !== taskId
        ),
      };

      const updatedNotifications = [
        ...state.notifications,
        `🗑️ Task "${task?.title}" deleted`,
      ];

      const updatedActivity = [
        ...state.activityLog,
        `${new Date().toLocaleString()} - Deleted task "${task?.title}"`,
      ];

      localStorage.setItem(
        "taskflow-tasks",
        JSON.stringify(updatedTasks)
      );

      localStorage.setItem(
        "taskflow-notifications",
        JSON.stringify(updatedNotifications)
      );

      localStorage.setItem(
        "taskflow-activity",
        JSON.stringify(updatedActivity)
      );

      return {
        tasks: updatedTasks,
        notifications: updatedNotifications,
        activityLog: updatedActivity,
      };
    }),
      editTask: (column, updatedTask) =>
    set((state) => {
      const updatedTasks = {
        ...state.tasks,
        [column]: state.tasks[column].map((task) =>
          task.id === updatedTask.id ? updatedTask : task
        ),
      };

      const updatedNotifications = [
        ...state.notifications,
        `✏️ Task "${updatedTask.title}" updated`,
      ];

      const updatedActivity = [
        ...state.activityLog,
        `${new Date().toLocaleString()} - Updated task "${updatedTask.title}"`,
      ];

      localStorage.setItem(
        "taskflow-tasks",
        JSON.stringify(updatedTasks)
      );

      localStorage.setItem(
        "taskflow-notifications",
        JSON.stringify(updatedNotifications)
      );

      localStorage.setItem(
        "taskflow-activity",
        JSON.stringify(updatedActivity)
      );

      return {
        tasks: updatedTasks,
        notifications: updatedNotifications,
        activityLog: updatedActivity,
      };
    }),
      exportTasks: () => {
    const tasks = get().tasks;

    const blob = new Blob(
      [JSON.stringify(tasks, null, 2)],
      {
        type: "application/json",
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "TaskFlow-Tasks.json";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  },

  clearNotifications: () => {
    localStorage.setItem(
      "taskflow-notifications",
      JSON.stringify([])
    );

    set({
      notifications: [],
    });
  },
}));

export default useTaskStore;
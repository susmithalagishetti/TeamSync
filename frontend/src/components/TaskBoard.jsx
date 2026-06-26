import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import API from "../services/api";
import EditTaskModal from "./EditTaskModal";

const socket = io(import.meta.env.VITE_API_URL.replace("/api", ""));

function TaskBoard({ refresh }) {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] =
    useState(null);
  const [loading, setLoading] =
  useState(true);

  useEffect(() => {
    fetchTasks();

    socket.on("taskUpdated", () => {
      fetchTasks();
    });

    return () => {
      socket.off("taskUpdated");
    };
  }, [refresh]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const token =
        localStorage.getItem("token");

      const res = await API.get(
        "/tasks",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTasks(res.data);
      setLoading(false);

    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  const updateStatus = async (
    taskId,
    status
  ) => {
    try {
      const token =
        localStorage.getItem("token");

      await API.put(
        `/tasks/${taskId}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTask = async (
    taskId
  ) => {
    try {
      const confirmDelete =
        window.confirm(
          "Delete this task?"
        );

      if (!confirmDelete) return;

      const token =
        localStorage.getItem("token");

      await API.delete(
        `/tasks/${taskId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const todo = tasks.filter(
    (task) => task.status === "Todo"
  );

  const progress = tasks.filter(
    (task) =>
      task.status === "In Progress"
  );

  const completed = tasks.filter(
    (task) =>
      task.status === "Completed"
  );

  const progressPercentage =
    tasks.length === 0
      ? 0
      : Math.round(
          (completed.length /
            tasks.length) *
            100
        );

  const getPriorityClass = (
    priority
  ) => {
    if (priority === "High")
      return "priority-high";

    if (priority === "Medium")
      return "priority-medium";

    return "priority-low";
  };

  const renderTask = (
    task,
    buttonText,
    nextStatus
  ) => (
    <div
      className="task-card"
      key={task._id}
      style={{
        background: "#fff",
        borderRadius: "12px",
        padding: "14px",
        marginBottom: "12px",
        boxShadow:
          "0 2px 10px rgba(0,0,0,0.08)",
        borderLeft:
          task.priority === "High"
            ? "4px solid #ef4444"
            : task.priority ===
              "Medium"
            ? "4px solid #f59e0b"
            : "4px solid #22c55e",
      }}
    >
      <h4>{task.title}</h4>

      <p>{task.description}</p>

      {task.assignedTo && (
        <p
          style={{
            fontSize: "13px",
            color: "#475569",
            marginBottom: "8px",
          }}
        >
          👤 Assigned:
          {" "}
          <strong>
            {task.assignedTo.name}
          </strong>
        </p>
      )}

      <div
        className={`priority-badge ${getPriorityClass(
          task.priority
        )}`}
      >
        {task.priority}
      </div>

      {task.dueDate && (
        <p className="due-date">
          📅{" "}
          {new Date(
            task.dueDate
          ).toLocaleDateString()}
        </p>
      )}

      <div className="action-buttons">
        {nextStatus && (
          <button
            onClick={() =>
              updateStatus(
                task._id,
                nextStatus
              )
            }
            style={{
              flex: 1,
              marginTop: 0,
            }}
          >
            {buttonText}
          </button>
        )}

        <button
          className="edit-btn"
          onClick={() =>
            setEditingTask(task)
          }
        >
          ✏️
        </button>

        <button
          className="delete-btn"
          onClick={() =>
            deleteTask(task._id)
          }
        >
          🗑
        </button>
      </div>
    </div>
  );

  return (
    <>
    {loading && (
  <div
    style={{
      textAlign: "center",
      padding: "20px",
      fontWeight: "600",
      color: "#2563eb",
    }}
  >
    Loading Tasks...
  </div>
)}
      <div className="progress-card">
        <div className="progress-header">
          <h3>Project Progress</h3>

          <span>
            {progressPercentage}%
          </span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${progressPercentage}%`,
            }}
          ></div>
        </div>
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <h2>{tasks.length}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card">
          <h2>{todo.length}</h2>
          <p>Todo</p>
        </div>

        <div className="stat-card">
          <h2>{progress.length}</h2>
          <p>In Progress</p>
        </div>

        <div className="stat-card">
          <h2>{completed.length}</h2>
          <p>Completed</p>
        </div>
      </div>

      <div className="kanban-container">
        <div className="kanban-column">
          <h3>Todo</h3>

          {todo.length === 0 ? (
  <p
    style={{
      color: "#94a3b8",
      textAlign: "center",
    }}
  >
    No Todo Tasks
  </p>
) : (
  todo.map((task) =>
    renderTask(
      task,
      "Start",
      "In Progress"
    )
  )
)}
        </div>

        <div className="kanban-column">
          <h3>In Progress</h3>

          {progress.length === 0 ? (
  <p
    style={{
      color: "#94a3b8",
      textAlign: "center",
    }}
  >
    No Tasks In Progress
  </p>
) : (
  progress.map((task) =>
    renderTask(
      task,
      "Complete",
      "Completed"
    )
  )
)}
        </div>

        <div className="kanban-column">
          <h3>Completed</h3>

          {completed.length === 0 ? (
  <p
    style={{
      color: "#94a3b8",
      textAlign: "center",
    }}
  >
    No Completed Tasks
  </p>
) : (
  completed.map((task) =>
    renderTask(task)
  )
)}
        </div>
      </div>

      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onClose={() =>
            setEditingTask(null)
          }
          onUpdated={fetchTasks}
        />
      )}
    </>
  );
}

export default TaskBoard;
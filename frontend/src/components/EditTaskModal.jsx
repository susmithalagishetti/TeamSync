import { useEffect, useState } from "react";
import API from "../services/api";

function EditTaskModal({
  task,
  onClose,
  onUpdated,
}) {
  const [title, setTitle] =
    useState("");

  const [
    description,
    setDescription,
  ] = useState("");

  const [priority, setPriority] =
    useState("Medium");

  const [dueDate, setDueDate] =
    useState("");

  const [
    assignedTo,
    setAssignedTo,
  ] = useState("");

  const [users, setUsers] =
    useState([]);

  useEffect(() => {
    if (task) {
      setTitle(task.title);

      setDescription(
        task.description || ""
      );

      setPriority(
        task.priority || "Medium"
      );

      setAssignedTo(
        task.assignedTo?._id || ""
      );

      setDueDate(
        task.dueDate
          ? new Date(task.dueDate)
              .toISOString()
              .split("T")[0]
          : ""
      );
    }

    fetchUsers();
  }, [task]);

  const fetchUsers = async () => {
    try {
      const token =
        localStorage.getItem(
          "token"
        );

      const res = await API.get(
        "/auth/users",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveTask = async () => {
    try {
      const token =
        localStorage.getItem(
          "token"
        );

      await API.put(
        `/tasks/edit/${task._id}`,
        {
          title,
          description,
          priority,
          dueDate,
          assignedTo,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      onUpdated();
      onClose();
    } catch (error) {
      console.log(error);
      alert("Update Failed");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>Edit Task</h2>

        <input
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <input
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
        />

        <select
          value={priority}
          onChange={(e) =>
            setPriority(
              e.target.value
            )
          }
        >
          <option value="Low">
            Low
          </option>

          <option value="Medium">
            Medium
          </option>

          <option value="High">
            High
          </option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) =>
            setDueDate(
              e.target.value
            )
          }
        />

        <select
          value={assignedTo}
          onChange={(e) =>
            setAssignedTo(
              e.target.value
            )
          }
        >
          <option value="">
            Assign User
          </option>

          {users.map((user) => (
            <option
              key={user._id}
              value={user._id}
            >
              {user.name}
            </option>
          ))}
        </select>

        <div className="modal-actions">
          <button
            className="save-btn"
            onClick={saveTask}
          >
            Save
          </button>

          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditTaskModal;
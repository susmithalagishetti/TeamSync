import { useEffect, useState } from "react";
import API from "../services/api";

function CreateTask({ onTaskCreated }) {
  const [title, setTitle] =
    useState("");

  const [
    description,
    setDescription,
  ] = useState("");

  const [team, setTeam] =
    useState("");

  const [priority, setPriority] =
    useState("Medium");

  const [dueDate, setDueDate] =
    useState("");

  const [
    assignedTo,
    setAssignedTo,
  ] = useState("");

  const [teams, setTeams] =
    useState([]);

  const [users, setUsers] =
    useState([]);

  useEffect(() => {
    fetchTeams();
    fetchUsers();
  }, []);

  const fetchTeams = async () => {
    try {
      const token =
        localStorage.getItem(
          "token"
        );

      const res = await API.get(
        "/teams",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTeams(res.data);
    } catch (error) {
      console.log(
        "Fetch Teams Error:",
        error
      );
    }
  };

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
      console.log(
        "Fetch Users Error:",
        error
      );
    }
  };

  const createTask = async () => {
    if (
      !title ||
      !description ||
      !team
    ) {
      return alert(
        "Please fill all required fields"
      );
    }

    try {
      const token =
        localStorage.getItem(
          "token"
        );

      await API.post(
        "/tasks",
        {
          title,
          description,
          team,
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

      alert(
        "Task Created Successfully"
      );
      if (onTaskCreated) {
  onTaskCreated();
}

      setTitle("");
      setDescription("");
      setTeam("");
      setPriority("Medium");
      setDueDate("");
      setAssignedTo("");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data
          ?.message ||
          "Failed to create task"
      );
    }
  };

  return (
    <div className="card">
      <h3>📝 Create Task</h3>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <textarea
        placeholder="Task Description"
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
        value={team}
        onChange={(e) =>
          setTeam(
            e.target.value
          )
        }
      >
        <option value="">
          Select Team
        </option>

        {teams.map((team) => (
          <option
            key={team._id}
            value={team._id}
          >
            {team.name}
          </option>
        ))}
      </select>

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

      <button
        onClick={createTask}
      >
        Create Task
      </button>
    </div>
  );
}


export default CreateTask;
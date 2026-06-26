import { useEffect, useState } from "react";
import API from "../services/api";

function DashboardStats() {
  const [tasks, setTasks] = useState([]);
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");

      const [taskRes, teamRes] = await Promise.all([
        API.get("/tasks", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
        API.get("/teams", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
      ]);

      setTasks(taskRes.data);
      setTeams(teamRes.data);
    } catch (error) {
      console.log(error);
    }
  };

  const completed = tasks.filter(
    (t) => t.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (t) => t.status !== "Completed"
  ).length;

  return (
    <div
      className="stats-container"
      style={{
        marginBottom: "20px",
      }}
    >
      <div className="stat-card">
        <h2>{teams.length}</h2>
        <p>👥 Teams</p>
      </div>

      <div className="stat-card">
        <h2>{tasks.length}</h2>
        <p>📋 Tasks</p>
      </div>

      <div className="stat-card">
        <h2>{completed}</h2>
        <p>✅ Completed</p>
      </div>

      <div className="stat-card">
        <h2>{pending}</h2>
        <p>⏳ Pending</p>
      </div>
    </div>
  );
}

export default DashboardStats;
import { useEffect, useState } from "react";
import API from "../services/api";

function TeamList({ refresh }) {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    fetchTeams();
  }, [refresh]);

  const fetchTeams = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/teams", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTeams(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="card">
      <h3>Teams</h3>

      {teams.length === 0 ? (
        <p
          style={{
            textAlign: "center",
            color: "#64748b",
            marginTop: "20px",
          }}
        >
          No Teams Created
        </p>
      ) : (
        teams.map((team) => (
          <div
            key={team._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              marginBottom: "12px",
              padding: "12px",
              transition: "0.3s",
              cursor: "pointer",
            }}
          >
            <h4
              style={{
                marginBottom: "6px",
              }}
            >
              {team.name}
            </h4>

            <p
              style={{
                color: "#555",
                margin: 0,
              }}
            >
              {team.description}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default TeamList;
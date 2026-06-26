import { useState } from "react";
import API from "../services/api";

function CreateTeam({ onTeamCreated }) {
  const [name, setName] =
    useState("");

  const [
    description,
    setDescription,
  ] = useState("");

  const createTeam = async () => {
    try {
      const token =
        localStorage.getItem(
          "token"
        );

      await API.post(
        "/teams",
        {
          name,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(
        "Team Created Successfully"
      );
      if (onTeamCreated) {
  onTeamCreated();
}

      setName("");
      setDescription("");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data
          ?.message ||
          "Failed to create team"
      );
    }
  };

  return (
    <div className="card">
      <h3>👥 Create Team</h3>

      <input
        type="text"
        placeholder="Team Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) =>
          setDescription(
            e.target.value
          )
        }
      />

      <button
        onClick={createTeam}
      >
        Create Team
      </button>
    </div>
  );
}

export default CreateTeam;
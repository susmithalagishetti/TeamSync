import { useState } from "react";
import Navbar from "../components/Navbar";
import CreateTeam from "../components/CreateTeam";
import CreateTask from "../components/CreateTask";
import TeamList from "../components/TeamList";
import TaskBoard from "../components/TaskBoard";
import ChatBox from "../components/ChatBox";
import OnlineUsers from "../components/OnlineUsers";
import ActivityFeed from "../components/ActivityFeed";
import Analytics from "../components/Analytics";
import DashboardStats from "../components/DashboardStats";

function Dashboard() {
  const [refreshTeams, setRefreshTeams] = useState(false);
  const [refreshTasks, setRefreshTasks] = useState(false);

  return (
    <>
      <Navbar />

      <DashboardStats />

      <div className="dashboard-top">
        <CreateTeam
          onTeamCreated={() =>
            setRefreshTeams(!refreshTeams)
          }
        />

        <CreateTask
          onTaskCreated={() =>
            setRefreshTasks(!refreshTasks)
          }
        />

        <TeamList refresh={refreshTeams} />

        <OnlineUsers />
      </div>

      <TaskBoard refresh={refreshTasks} />

      <Analytics />

      <ChatBox />

      <ActivityFeed />
    </>
  );
}

export default Dashboard;
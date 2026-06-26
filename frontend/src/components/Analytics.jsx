import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";
import { useEffect, useState } from "react";
import API from "../services/api";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Analytics() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const todo = tasks.filter(
    (t) => t.status === "Todo"
  ).length;

  const progress = tasks.filter(
    (t) => t.status === "In Progress"
  ).length;

  const completed = tasks.filter(
    (t) => t.status === "Completed"
  ).length;

  const barData = {
    labels: [
      "Todo",
      "In Progress",
      "Completed",
    ],
    datasets: [
      {
        label: "Tasks",
        data: [
          todo,
          progress,
          completed,
        ],
        backgroundColor: [
          "#3b82f6",
          "#f59e0b",
          "#22c55e",
        ],
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: "Task Status Overview",
      },
    },
  };

  return (
    <div
      className="card"
      style={{
        marginTop: "20px",
      }}
    >
      <h3>📊 Analytics Dashboard</h3>

      <div
        style={{
          width: "100%",
          height: "250px",
        }}
      >
        <Bar
          data={barData}
          options={options}
        />
      </div>
    </div>
  );
}

export default Analytics;
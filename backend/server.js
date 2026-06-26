const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const http = require("http");
const { Server } = require("socket.io");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const teamRoutes = require("./routes/teamRoutes");
const taskRoutes = require("./routes/taskRoutes");
const activityRoutes = require(
  "./routes/activityRoutes"
);
const notificationRoutes = require(
  "./routes/notificationRoutes"
);

dotenv.config();

connectDB();

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// Online Users
let onlineUsers = [];

app.use(
  cors({
    origin:
      process.env.CLIENT_URL ||
      "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("TeamSync Backend Running");
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/activity", activityRoutes);
app.use(
  "/api/notifications",
  notificationRoutes
);

// Socket.IO
io.on("connection", (socket) => {
  console.log(
    "User Connected:",
    socket.id
  );

  socket.on(
    "userOnline",
    (userName) => {
      if (
        userName &&
        !onlineUsers.includes(
          userName
        )
      ) {
        onlineUsers.push(
          userName
        );
      }

      io.emit(
        "onlineUsers",
        onlineUsers
      );
    }
  );

  socket.on(
    "joinTeam",
    (teamId) => {
      socket.join(teamId);

      console.log(
        `Joined Team: ${teamId}`
      );
    }
  );

  socket.on(
    "sendMessage",
    (data) => {
      io.to(
        data.teamId
      ).emit(
        "receiveMessage",
        data
      );
    }
  );

  socket.on(
    "taskUpdated",
    (data) => {
      io.to(
        data.teamId
      ).emit(
        "taskUpdated",
        data
      );
    }
  );

  socket.on(
    "disconnect",
    () => {
      console.log(
        "User Disconnected:",
        socket.id
      );

      io.emit(
        "onlineUsers",
        onlineUsers
      );
    }
  );
});

const PORT =
  process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});
import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_API_URL.replace("/api", ""));

function OnlineUsers() {
  const [onlineUsers, setOnlineUsers] =
    useState([]);

  useEffect(() => {
    const userName =
      localStorage.getItem(
        "userName"
      );

    socket.emit(
      "userOnline",
      userName
    );

    socket.on(
      "onlineUsers",
      (users) => {
        setOnlineUsers(users);
      }
    );

    return () => {
      socket.off(
        "onlineUsers"
      );
    };
  }, []);

  return (
    <div className="card">
      <h3>
        🟢 Online Users (
        {onlineUsers.length})
      </h3>

      {onlineUsers.map(
        (user, index) => (
          <div
            key={index}
            style={{
              padding: "8px 0",
            }}
          >
            🟢 {user}
          </div>
        )
      )}
    </div>
  );
}

export default OnlineUsers;
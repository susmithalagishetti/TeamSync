import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_API_URL.replace("/api", ""));
function ChatBox() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.emit("joinTeam", "global-room");

    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [
        ...prev,
        data,
      ]);
    });

    return () => {
      socket.off("receiveMessage");
    };
  }, []);

  const sendMessage = () => {
    if (!message.trim()) return;

    const msg = {
      teamId: "global-room",
      sender:
        localStorage.getItem(
          "userName"
        ) || "Anonymous",
      text: message,
      time:
        new Date().toLocaleTimeString(),
    };

    socket.emit("sendMessage", msg);

    setMessage("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="chat-card">
      <h3>💬 Team Chat</h3>

      <div className="chat-container">
        {messages.length === 0 ? (
          <p
            style={{
              textAlign: "center",
              color: "#64748b",
            }}
          >
            No messages yet
          </p>
        ) : (
          messages.map(
            (msg, index) => (
              <div
                key={index}
                className="chat-message"
              >
                <strong>
                  👤 {msg.sender}
                </strong>

                <br />

                <small>
                  {msg.time}
                </small>

                <br />

                {msg.text}
              </div>
            )
          )
        )}
      </div>

      <input
        type="text"
        placeholder="Type a message..."
        value={message}
        onChange={(e) =>
          setMessage(
            e.target.value
          )
        }
        onKeyDown={
          handleKeyPress
        }
      />

      <button
        onClick={sendMessage}
      >
        Send Message
      </button>
    </div>
  );
}

export default ChatBox;
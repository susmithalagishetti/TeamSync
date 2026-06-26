import { useEffect, useState } from "react";
import API from "../services/api";

function NotificationBell() {
  const [notifications, setNotifications] =
    useState([]);

  useEffect(() => {
    fetchNotifications();

    const interval = setInterval(
      fetchNotifications,
      10000
    );

    return () =>
      clearInterval(interval);
  }, []);

  const fetchNotifications =
    async () => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        const res =
          await API.get(
            "/notifications",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

        setNotifications(
          res.data
        );
      } catch (error) {
        console.log(error);
      }
    };

  const unreadCount =
    notifications.filter(
      (n) => !n.isRead
    ).length || notifications.length;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        cursor: "pointer",
        fontSize: "22px",
      }}
    >
      🔔

      {unreadCount > 0 && (
        <span
          style={{
            position: "absolute",
            top: "-8px",
            right: "-10px",
            background: "#ef4444",
            color: "#fff",
            borderRadius: "50%",
            minWidth: "20px",
            height: "20px",
            fontSize: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold",
          }}
        >
          {unreadCount > 99
            ? "99+"
            : unreadCount}
        </span>
      )}
    </div>
  );
}

export default NotificationBell;
import NotificationBell from "./NotificationBell";
import { Link } from "react-router-dom";

function Navbar() {
  const userName =
    localStorage.getItem("userName") ||
    "User";

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");

    window.location.href = "/";
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2>🚀 TeamSync</h2>

        <span className="navbar-subtitle">
          Welcome, {userName}
        </span>
      </div>

      <div className="navbar-right">
        <NotificationBell />

        <div className="notification-badge">
          🟢 Online
        </div>

        <Link to="/about">
          <button
            className="logout-btn"
            style={{
              marginRight: "10px",
            }}
          >
            About
          </button>
        </Link>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
import { useState } from "react";
import {
  useNavigate,
  Link,
} from "react-router-dom";
import API from "../services/api";

function Login() {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post(
        "/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "userName",
        res.data.user.name
      );

      localStorage.setItem(
        "userEmail",
        res.data.user.email
      );

      localStorage.setItem(
        "userRole",
        res.data.user.role
      );

      alert("Login Successful");

      navigate("/dashboard");
    } catch (error) {
  console.log(error);
  console.log(error.response);

  alert(
    JSON.stringify(
      error.response?.data || error.message,
      null,
      2
    )
  );
}
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>🚀 TeamSync Login</h1>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            required
          />

          <button type="submit">
            Login
          </button>
        </form>

        <p
          style={{
            marginTop: "15px",
            textAlign: "center",
          }}
        >
          New User?{" "}
          <Link to="/register">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
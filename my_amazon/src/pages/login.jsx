import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import users from "../data/users";

function Login() {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ username: "", password: "" });

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) navigate("/home");
  }, [navigate]);

  const handleLogin = () => {
    const { username, password } = credentials;
    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }

    let matchedUser = null;
    for (let i = 0; i < users.length; i++) {
      if (users[i].email === username && users[i].password === password) {
        matchedUser = users[i];
        break; // stop once we find a match
      }
    }

    if (matchedUser) {
      localStorage.setItem("user", matchedUser.email);
      navigate("/home");
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#f0f0f0",
        textAlign: "center"
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Email"
          value={credentials.username}
          onChange={(e) =>
            setCredentials({ ...credentials, username: e.target.value })
          }
          style={{ display: "block", margin: "10px auto", padding: "8px" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={credentials.password}
          onChange={(e) =>
            setCredentials({ ...credentials, password: e.target.value })
          }
          style={{ display: "block", margin: "10px auto", padding: "8px" }}
        />

        <button
          onClick={handleLogin}
          style={{ marginTop: "10px", padding: "8px 20px", cursor: "pointer" }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;

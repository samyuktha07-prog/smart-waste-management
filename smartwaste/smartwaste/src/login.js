
import React, { useState } from "react";
import axios from "axios";
import "./login.css";

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isRegister) {
        const res = await axios.post(
          "http://localhost:5000/register",
          { name, email, password }
        );

        alert(res.data.message);
        setIsRegister(false);
      } else {
        const res = await axios.post(
          "http://localhost:5000/login",
          { email, password }
        );

        alert(res.data.message);
        onLogin(res.data.user);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>♻ Smart Waste Management</h1>
        <h2>{isRegister ? "Register" : "User Login"}</h2>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        <p>
          {isRegister ? "Already registered?" : "New user?"}
          <span
            onClick={() => setIsRegister(!isRegister)}
            style={{ color: "green", cursor: "pointer", marginLeft: "6px" }}
          >
            {isRegister ? "Login Here" : "Register Here"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;

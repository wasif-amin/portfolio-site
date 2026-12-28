import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5001";

function Login({ onLoginSuccess }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    fetch(`${API_URL}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ password }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Invalid password");
        return res.json();
      })
      .then((data) => {
        console.log(data.message);
        if (onLoginSuccess) onLoginSuccess();
        navigate("/");
      })
      .catch((err) => {
        console.error("Error in login:", err);
        setError(err.message);
      });
  }

  return (
    <div className="Project">
      <h1>enter password to login, Wasif</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
export default Login;

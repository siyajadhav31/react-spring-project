import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../UserAuthContext";

export default function UserLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:8080/api/v2/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      let data = {};
      const text = await res.text();
      if (text) {
        try { data = JSON.parse(text); } catch { console.warn("Invalid JSON from server"); }
      }

      if (res.ok && data.data?.token) {
        login(data.data.token);
        navigate("/user/vehicles");
      } else {
        setMessage(data.message || `Login failed (status ${res.status})`);
      }
    } catch (err) {
      console.error(err);
      setMessage("Login failed: " + err.message);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 400 }}>
      <h2>User Login</h2>
      {message && <div className="alert alert-danger">{message}</div>}
      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label>Email</label>
          <input type="email" className="form-control" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>

        <button type="submit" className="btn btn-success w-100">Login</button>
      </form>
    </div>
  );
}

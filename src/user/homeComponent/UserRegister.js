import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../UserAuthContext";

export default function UserRegister() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:8080/api/v2/user/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      let data = {};
      const text = await res.text();
      if (text) {
        try { data = JSON.parse(text); } catch { console.warn("Invalid JSON from server"); }
      }

      if (!res.ok) return setMessage(data.message || `Registration failed (status ${res.status})`);

      // Auto-login
      const loginRes = await fetch("http://localhost:8080/api/v2/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      let loginData = {};
      const loginText = await loginRes.text();
      if (loginText) {
        try { loginData = JSON.parse(loginText); } catch { console.warn("Invalid JSON from server"); }
      }

      if (!loginRes.ok || !loginData.data?.token) return setMessage("Login after registration failed");

      login(loginData.data.token);
      navigate("/user/vehicles");
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong: " + err.message);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 400 }}>
      <h2>User Register</h2>
      {message && <div className="alert alert-danger">{message}</div>}
      <form onSubmit={handleRegister}>
        <div className="mb-3">
          <label>Name</label>
          <input type="text" className="form-control" value={name} onChange={e => setName(e.target.value)} required />
        </div>

        <div className="mb-3">
          <label>Email</label>
          <input type="email" className="form-control" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>

        <button type="submit" className="btn btn-success w-100">Register & Login</button>
      </form>
    </div>
  );
}

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE_URL;
const AUTH_API = `${API_BASE}/auth/login`;
const ROLES = ["ADMIN", "SALES", "SUPPORT"];

function Login({ setUser }) {
  const [form, setForm] = useState({ email: "", password: "", role: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      // Send credentials with cookies for session authentication
      const res = await axios.post(AUTH_API, form, { withCredentials: true });
      if (res.data.success) {
        setUser(res.data);
        localStorage.setItem("role", res.data.role);
        localStorage.setItem("userId", res.data.userId);
        navigate("/dashboard");
      } else {
        setError(res.data.message || "Login failed");
      }
    } catch {
      setError("Server error");
    }
  };

  return (
    <>
    <h1 style={{color: '#4db6ac', width: '100vw', display: 'flex', justifyContent: 'center', fontSize: '40px'}}>CRM System</h1>
    <div className="login-card">
      <h2 className="login-header">Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <input className="form-input"
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input className="form-input"
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <select className="form-select"
          name="role"
          value={form.role}
          onChange={handleChange}
          required
        >
          <option value="">Select Role</option>
          {ROLES.map((role) => (
            <option key={role} value={role}>{role}</option>
          ))}
        </select>
        <button type="submit" className="login-button">Login</button>
      </form>
      {error && <div style={{ color: "red", marginTop: 10 }} className="error-message">{error}</div>}
    </div>
    </>
  );
}

export default Login;
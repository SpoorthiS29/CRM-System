import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import axios from "axios";
import Login from "./Login";
import Dashboard from "./Dashboard";
import User from "./User";
import Lead from "./Lead";
import Ticket from "./Ticket";
import Deal from "./Deal";
import Report from "./Report";
import './App.css'
import Customer from "./Customer";

const API_BASE = import.meta.env.VITE_API_BASE_URL;
const LOGOUT_API = `${API_BASE}/logout`;


function App() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("role", user.role);
      localStorage.setItem("userId", user.userId);
    } else {
      localStorage.removeItem("user");
      localStorage.removeItem("role");
      localStorage.removeItem("userId");
    }
  }, [user]);

  const role = user?.role || localStorage.getItem("role");

  const handleLogout = async () => {
    try {
      await axios.post(LOGOUT_API, {}, { withCredentials: true });
    } catch (e) {
      // Ignore errors on logout
    }
    setUser(null);
  };

  return (
    <Router>
      <div className="app-container">
        {!user ? (
          <Routes>
            <Route path="/*" element={<Login setUser={setUser} />} />
          </Routes>
        ) : (
          <>
            <nav className="nav-bar">
              <Link to="/dashboard">Dashboard</Link>
              {role === "ADMIN" && <Link to="/users">Users</Link>}
              {(role === "ADMIN" || role === "SALES" || role === "SUPPORT") && <Link to="/customers">Customers</Link>}
              {(role === "ADMIN" || role === "SALES") && <Link to="/leads">Leads</Link>}
              {(role === "ADMIN" || role === "SALES") && <Link to="/deals">Deals</Link>}
              {(role === "ADMIN" || role === "SUPPORT") && <Link to="/tickets">Tickets</Link>}                          
              {(role === "ADMIN" || role === "SALES" || role === "SUPPORT") && <Link to="/reports">Report</Link>}
              <button onClick={handleLogout}>Logout</button>
            </nav>
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              {role === "ADMIN" && <Route path="/users" element={<User />} />}
              {(role === "ADMIN" || role === "SALES" || role === "SUPPORT") && <Route path="/customers" element={<Customer />} />}
              {(role === "ADMIN" || role === "SALES") && <Route path="/leads" element={<Lead />} />}
              {(role === "ADMIN" || role === "SALES") && <Route path="/deals" element={<Deal />} />}
              {(role === "ADMIN" || role === "SUPPORT") && <Route path="/tickets" element={<Ticket />} />}              
              
              <Route path="/reports" element={<Report />} />
              <Route path="*" element={<Navigate to="/dashboard" />} />
            </Routes>
          </>
        )}
      </div>
    </Router>
  );
}

export default App;
import React, { useEffect, useState } from "react";
import axios from "axios";
const API_BASE = import.meta.env.VITE_API_BASE_URL;
function Dashboard() {
  const [stats, setStats] = useState({ totalCustomers: 0, recentCustomers: [] });

  useEffect(() => {
    axios.get(`${API_BASE}`)
      .then(res => setStats(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="dashboard-container">
      <h2 className="dash-header">CRM Dashboard</h2>
      <div>
        <strong>Total Customers:</strong> {stats.totalCustomers}
      </div>
      <h3>Recent Customers</h3>
      <table className="dash-table">
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {stats.recentCustomers && stats.recentCustomers.map(c => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
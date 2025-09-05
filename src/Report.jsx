import React, { useEffect, useState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
const API_BASE = import.meta.env.VITE_API_BASE_URL;
const REPORT_API = `${API_BASE}/reports`;
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

function Report() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    axios.get(REPORT_API, { withCredentials: true })
      .then(res => setReport(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!report) return <div>Loading...</div>;

  const pieData = [
    { name: "Customers", value: report.totalCustomers },
    { name: "Deals", value: report.totalDeals },
    // { name: "Sales", value: report.totalSales },
    { name: "Tickets", value: report.totalTickets },
  ];

  return (
    <div className="report-container">
      <h2 className="report-header">CRM Reports & Insights</h2>

      <div className="report-content">
        <div className="report-details">
          <div><strong>Total Customers:</strong> {report.totalCustomers}</div>
          <div><strong>Total Deals:</strong> {report.totalDeals}</div>
          <div><strong>Total Sales:</strong> ₹{report.totalSales}</div>
          <div><strong>Total Tickets:</strong> {report.totalTickets}</div>
        </div>

        <div className="report-chart">
          <PieChart width={400} height={300}>
            <Pie
              data={pieData}
              cx={200}
              cy={150}
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>
      </div>
    </div>

  );
}

export default Report;
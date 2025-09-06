import React, { useEffect, useState } from "react";
import axios from "axios";
const API_BASE = import.meta.env.VITE_API_BASE_URL;
const LEAD_API = `${API_BASE}/leads`;
const CUSTOMER_API = `${API_BASE}/customers`;

function Lead() {
  const [leads, setLeads] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({
    customerId: "",
    source: "",
    status: "",
    assignedTo: ""
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchLeads();
    fetchCustomers();
  }, []);

  const fetchLeads = async () => {
    const res = await axios.get(LEAD_API, { withCredentials: true });
    setLeads(res.data);
  };

  const fetchCustomers = async () => {
    const res = await axios.get(CUSTOMER_API, { withCredentials: true });
    setCustomers(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Find selected customer object
    const selectedCustomer = customers.find(
      (c) => c.id === parseInt(form.customerId)
    );
    const payload = {
      customer: selectedCustomer,
      source: form.source,
      status: form.status,
      assignedTo: form.assignedTo
    };
    if (editingId) {
      await axios.put(`${LEAD_API}/${editingId}`, payload, { withCredentials: true });
    } else {
      await axios.post(LEAD_API, payload, { withCredentials: true });
    }
    setForm({ customerId: "", source: "", status: "", assignedTo: "" });
    setEditingId(null);
    fetchLeads();
  };

  const handleEdit = (lead) => {
    setForm({
      customerId: lead.customer ? lead.customer.id : "",
      source: lead.source,
      status: lead.status,
      assignedTo: lead.assignedTo
    });
    setEditingId(lead.leadId);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${LEAD_API}/${id}`, { withCredentials: true });
    fetchLeads();
  };

  return (
    <div className="lead-container">
      <h2 className="lead-header">Leads</h2>
      <form onSubmit={handleSubmit} className="lead-form">
        <select
          name="customerId"
          value={form.customerId}
          onChange={handleChange}
          required
        >
          <option value="">Select Customer</option>
          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          name="source"
          placeholder="Source"
          value={form.source}
          onChange={handleChange}
          required
        />
        <input
          name="status"
          placeholder="Status"
          value={form.status}
          onChange={handleChange}
          required
        />
        <input
          name="assignedTo"
          placeholder="Assigned To"
          value={form.assignedTo}
          onChange={handleChange}
          required
        />
        <button type="submit" className="lead-btn">{editingId ? "Update" : "Add"}</button>
        {editingId && (
          <button className="lead-btn"
            type="button"
            onClick={() =>
              setEditingId(null) ||
              setForm({ customerId: "", source: "", status: "", assignedTo: "" })
            }
          >
            Cancel
          </button>
        )}
      </form>
      <table className="lead-table">
        <thead>
          <tr>
            <th>Lead ID</th>
            <th>Customer</th>
            <th>Source</th>
            <th>Status</th>
            <th>Assigned To</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.leadId}>
              <td>{lead.leadId}</td>
              <td>{lead.customer ? lead.customer.name : ""}</td>
              <td>{lead.source}</td>
              <td>{lead.status}</td>
              <td>{lead.assignedTo}</td>
              <td>
                <button onClick={() => handleEdit(lead)} className="lead-btn">Edit</button>
                <button onClick={() => handleDelete(lead.leadId)} className="lead-btn">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Lead;
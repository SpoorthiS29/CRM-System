import React, { useEffect, useState } from "react";
import axios from "axios";
const API_BASE = import.meta.env.VITE_API_BASE_URL;
const TICKET_API = `${API_BASE}/tickets`;
const CUSTOMER_API = `${API_BASE}/customers`;

function Ticket() {
  const [tickets, setTickets] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({
    customerId: "",
    issue: "",
    assignedTo: "",
    status: "",
    resolutionDate: ""
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchTickets();
    fetchCustomers();
  }, []);

  const fetchTickets = async () => {
    const res = await axios.get(TICKET_API, { withCredentials: true });
    setTickets(res.data);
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
    const selectedCustomer = customers.find(
      (c) => c.id === parseInt(form.customerId)
    );
    const payload = {
      customer: selectedCustomer,
      issue: form.issue,
      assignedTo: form.assignedTo,
      status: form.status,
      resolutionDate: form.resolutionDate ? form.resolutionDate : null
    };
    if (editingId) {
      await axios.put(`${TICKET_API}/${editingId}`, payload, { withCredentials: true });
    } else {
      await axios.post(TICKET_API, payload, { withCredentials: true });
    }
    setForm({
      customerId: "",
      issue: "",
      assignedTo: "",
      status: "",
      resolutionDate: ""
    });
    setEditingId(null);
    fetchTickets();
  };

  const handleEdit = (ticket) => {
    setForm({
      customerId: ticket.customer ? ticket.customer.id : "",
      issue: ticket.issue,
      assignedTo: ticket.assignedTo,
      status: ticket.status,
      resolutionDate: ticket.resolutionDate ? ticket.resolutionDate : ""
    });
    setEditingId(ticket.ticketId);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${TICKET_API}/${id}`, { withCredentials: true });
    fetchTickets();
  };

  return (
    <div className="ticket-container">
      <h2 className="ticket-header">Tickets</h2>
      <form onSubmit={handleSubmit} className="ticket-form">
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
          name="issue"
          placeholder="Issue"
          value={form.issue}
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
        <input
          name="status"
          placeholder="Status"
          value={form.status}
          onChange={handleChange}
          required
        />
        <input
          name="resolutionDate"
          type="date"
          value={form.resolutionDate}
          onChange={handleChange}
        />
        <button type="submit" className="ticket-btn">{editingId ? "Update" : "Add"}</button>
        {editingId && (
          <button className="ticket-btn"
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm({
                customerId: "",
                issue: "",
                assignedTo: "",
                status: "",
                resolutionDate: ""
              });
            }}
          >
            Cancel
          </button>
        )}
      </form>
      <table className="ticket-table">
        <thead>
          <tr>
            <th>Ticket ID</th>
            <th>Customer</th>
            <th>Issue</th>
            <th>Assigned To</th>
            <th>Status</th>
            <th>Resolution Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.ticketId}>
              <td>{ticket.ticketId}</td>
              <td>{ticket.customer ? ticket.customer.name : ""}</td>
              <td>{ticket.issue}</td>
              <td>{ticket.assignedTo}</td>
              <td>{ticket.status}</td>
              <td>{ticket.resolutionDate}</td>
              <td>
                <button onClick={() => handleEdit(ticket)} className="ticket-btn">Edit</button>
                <button onClick={() => handleDelete(ticket.ticketId)} className="ticket-btn">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Ticket;
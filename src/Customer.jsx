import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL;
const API_URL = `${API_BASE}/customers`;

function Customer() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    const res = await axios.get(API_URL, { withCredentials: true });
    setCustomers(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      email: form.email,
      phone: form.phone
    }
    if (editingId) {
      await axios.put(`${API_URL}/${editingId}`, payload, { withCredentials: true });
    } else {
      await axios.post(API_URL, payload, { withCredentials: true });
    }
    setForm({ name: "", email: "", phone: "" });
    setEditingId(null);
    fetchCustomers();
  };

  const handleEdit = (customer) => {
    setForm({ name: customer.name, email: customer.email, phone: customer.phone });
    setEditingId(customer.id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/${id}`, { withCredentials: true });
    fetchCustomers();
  };

  return (
    <div className="customer-container">
      <h2 className="cust-header">Customers</h2>
      <form onSubmit={handleSubmit} className="cust-form">
        <input className="cust-input"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input className="cust-input"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input className="cust-input"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <button type="submit" className="cust-btn">{editingId ? "Update" : "Add"}</button>
        {editingId && (
          <button type="button" className="cust-btn" onClick={() => { setEditingId(null); setForm({ name: "", email: "", phone: "" }); }}>
            Cancel
          </button>
        )}
      </form>
      <table className="cust-table">
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Phone</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>
                <button onClick={() => handleEdit(c)} className="cust-btn">Edit</button>
                <button onClick={() => handleDelete(c.id)} className="cust-btn">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Customer;
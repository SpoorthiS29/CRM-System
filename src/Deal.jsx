import React, { useEffect, useState } from "react";
import axios from "axios";
const API_BASE = import.meta.env.VITE_API_BASE_URL;
const DEAL_API = `${API_BASE}/deals`;
const CUSTOMER_API = `${API_BASE}/customers`;

function Deal() {
  const [deals, setDeals] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({
    title: "",
    amount: "",
    stage: "",
    closeDate: "",
    customerId: ""
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchDeals();
    fetchCustomers();
  }, []);

  const fetchDeals = async () => {
    const res = await axios.get(DEAL_API, { withCredentials: true });
    setDeals(res.data);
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
      title: form.title,
      amount: parseFloat(form.amount),
      stage: form.stage,
      closeDate: form.closeDate ? form.closeDate : null,
      customer: selectedCustomer
    };
    if (editingId) {
      await axios.put(`${DEAL_API}/${editingId}`, payload, { withCredentials: true });
    } else {
      await axios.post(DEAL_API, payload, { withCredentials: true });
    }
    setForm({
      title: "",
      amount: "",
      stage: "",
      closeDate: "",
      customerId: ""
    });
    setEditingId(null);
    fetchDeals();
  };

  const handleEdit = (deal) => {
    setForm({
      title: deal.title,
      amount: deal.amount,
      stage: deal.stage,
      closeDate: deal.closeDate ? deal.closeDate : "",
      customerId: deal.customer ? deal.customer.id : ""
    });
    setEditingId(deal.dealId);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${DEAL_API}/${id}`, { withCredentials: true });
    fetchDeals();
  };

  return (
    <div className="deal-container">
      <h2 className="deal-header">Deals</h2>
      <form onSubmit={handleSubmit} className="deal-form">
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          name="amount"
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          required
        />
        <input
          name="stage"
          placeholder="Stage"
          value={form.stage}
          onChange={handleChange}
          required
        />
        <input
          name="closeDate"
          type="date"
          value={form.closeDate}
          onChange={handleChange}
        />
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
        <button type="submit" className="deal-btn">{editingId ? "Update" : "Add"}</button>
        {editingId && (
          <button className="deal-btn"
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm({
                title: "",
                amount: "",
                stage: "",
                closeDate: "",
                customerId: ""
              });
            }}
          >
            Cancel
          </button>
        )}
      </form>
      <table className="deal-table">
        <thead>
          <tr>
            <th>Deal ID</th>
            <th>Title</th>
            <th>Amount</th>
            <th>Stage</th>
            <th>Close Date</th>
            <th>Customer</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {deals.map((deal) => (
            <tr key={deal.dealId}>
              <td>{deal.dealId}</td>
              <td>{deal.title}</td>
              <td>{deal.amount}</td>
              <td>{deal.stage}</td>
              <td>{deal.closeDate}</td>
              <td>{deal.customer ? deal.customer.name : ""}</td>
              <td>
                <button onClick={() => handleEdit(deal)} className="deal-btn">Edit</button>
                <button onClick={() => handleDelete(deal.dealId)} className="deal-btn">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Deal;
import React, { useEffect, useState } from "react";
import axios from "axios";
const API_BASE = import.meta.env.VITE_API_BASE_URL;
const USER_API = `${API_BASE}/users`;
const ROLES = ["ADMIN", "SALES", "SUPPORT"];

function User() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: ""
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await axios.get(USER_API, { withCredentials: true });
    setUsers(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form };
    if (editingId) {
      await axios.put(`${USER_API}/${editingId}`, payload, { withCredentials: true });
    } else {
      await axios.post(USER_API, payload, { withCredentials: true });
    }
    setForm({ name: "", email: "", password: "", role: "" });
    setEditingId(null);
    fetchUsers();
  };

  const handleEdit = (user) => {
    setForm({
      name: user.name,
      email: user.email,
      password: "",
      role: user.role
    });
    setEditingId(user.userId);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${USER_API}/${id}`, { withCredentials: true });
    fetchUsers();
  };

  return (
    <div className="user-container">
      <h2 className="user-header">User Management</h2>
      <form onSubmit={handleSubmit} className="user-form">
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder={editingId ? "New Password (leave blank to keep)" : "Password"}
          value={form.password}
          onChange={handleChange}
          required={!editingId}
        />
         <select
          name="role"
          value={form.role}
          onChange={handleChange}
          required
        >
          <option value="" disabled>
            Select Role
          </option>
          {ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>

        <button type="submit" className="user-btn">{editingId ? "Update" : "Add"}</button>
        {editingId && (
          <button className="user-btn"
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm({ name: "", email: "", password: "", role: "" });
            }}
          >
            Cancel
          </button>
        )}
      </form>
      <table className="user-table">
        <thead>
          <tr>
            <th>User ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.userId}>
              <td>{user.userId}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>
                <button onClick={() => handleEdit(user)} className="user-btn">Edit</button>
                <button onClick={() => handleDelete(user.userId)} className="user-btn">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default User;
import { useNavigate } from "react-router-dom";


import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminContacts = () => {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState([]);

  // Check authentication
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin");
    }
  }, [navigate]);

  // Fetch contact data from backend
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/contacts");
        setContacts(res.data);
      } catch (err) {
        console.error("Error fetching contacts:", err);
      }
    };
    fetchContacts();
  }, []);

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("adminToken"); // if you use authentication later
    window.location.href = "/"; // redirect to home page
  };

  return (
    <div>
      {/* ✅ Top Blue Header Bar */}
      <header
        style={{
          backgroundColor: "#1e40af",
          color: "white",
          padding: "10px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ fontSize: "22px", fontWeight: "bold" }}>GypsumWorks</h1>
        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "#ef4444",
            color: "white",
            border: "none",
            borderRadius: "5px",
            padding: "8px 15px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </header>

      {/* ✅ Page Title */}
      <div style={{ background: "#2563eb", color: "white", padding: "15px 25px" }}>
        <h2 style={{ fontSize: "18px" }}>📋 Admin Dashboard — Contact Submissions</h2>
      </div>

{/* ✅ Contact Table */}
<div style={{ padding: "30px" }}>
  <table style={{ width: "100%", borderCollapse: "collapse" }}>
    <thead>
      <tr style={{ backgroundColor: "#2563eb", color: "white" }}>
              <th style={{ padding: "12px" }}>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>City</th>
              <th>Message</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {contacts.length > 0 ? (
              contacts.map((c) => (
                <tr key={c._id} style={{ borderBottom: "1px solid #ddd", textAlign: "center" }}>
                  <td style={{ padding: "10px" }}>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.mobile}</td>
                  <td>{c.city}</td>
                  <td>{c.message}</td>
                  <td>
                    {c.createdAt
                      ? new Date(c.createdAt).toLocaleString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "—"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ padding: "20px", textAlign: "center" }}>
                  No contact submissions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminContacts;

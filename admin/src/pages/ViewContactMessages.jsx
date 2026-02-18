import React, { useEffect, useState } from "react";
import axios from "axios";

function ViewContactMessages() {
  const [messages, setMessages] = useState([]);

  const fetchMessages = async () => {
    try {
      const res = await axios.get("http://localhost:3000/contact/messages");
      setMessages(res.data.data);
    } catch (error) {
      console.log("Error loading messages:", error);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this message?")) return;

    try {
      await axios.delete(`http://localhost:3000/contact/messages/${id}`);
      fetchMessages();
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Contact Messages</h3>

      <div className="table-responsive">
        <table className="table table-bordered table-hover text-center">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Subject</th>
              <th>Message</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {messages.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-danger fw-bold">
                  No Messages Found
                </td>
              </tr>
            ) : (
              messages.map((msg, index) => (
                <tr key={msg._id}>
                  <td>{index + 1}</td>
                  <td>{msg.name}</td>
                  <td>{msg.email}</td>
                  <td>{msg.mobile}</td>
                  <td>{msg.subject}</td>
                  <td>{msg.message}</td>
                  <td>{new Date(msg.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(msg._id)}
                    >
                      <i className="bi bi-trash"></i> Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ViewContactMessages;

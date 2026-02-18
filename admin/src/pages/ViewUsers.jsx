import React, { useEffect, useState } from "react";
import axios from "axios";

function ViewUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:3000/users", { withCredentials: true });
      setUsers(response.data);
    } catch (error) {
      console.log("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await axios.delete(`http://localhost:3000/users/${id}`, { withCredentials: true });
      fetchUsers();
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Registered Users</h3>
      <div className="table-responsive">
        <table className="table table-bordered table-hover text-center align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Profile</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="9" className="text-danger fw-bold">No Users Found</td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr key={user._id}>
                  <td>{index + 1}</td>
                  <td>
                    <img
                      src={user.image ? `http://localhost:3000/${user.image}` : "/default-user.png"}
                      alt="user"
                      width="60"
                      height="60"
                      className="rounded-circle border"
                      style={{ objectFit: "cover" }}
                    />
                  </td>
                  <td>{user.fullName}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.gender || "N/A"}</td>
                  <td>{user.dob || "N/A"}</td>
                  <td>{user.address || "N/A"}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(user._id)}>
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

export default ViewUsers;

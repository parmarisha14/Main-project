import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/ChangePassword.css";

function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmNewPassword) {
      setMessage("New password & Confirm password do not match");
      setIsSuccess(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/change-password", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oldPassword, newPassword }),
      });

      const data = await response.json();
      setMessage(data.message || "Something went wrong");
      setIsSuccess(response.ok);

      if (response.ok) {
        setTimeout(() => navigate("/profile"), 1200);
      }
    } catch (err) {
      setMessage("Server error");
      setIsSuccess(false);
    }
  };

  return (
    <div className="change-password-wrapper">
      <div className="card">
        <h2 className="title">Change Password</h2>
        <p className="subtitle">Update your account password securely</p>

        {message && (
          <div className={`alert ${isSuccess ? "alert-success" : "alert-error"}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="inputBox">
            <input
              className="input"
              type="password"
              placeholder="Old Password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              required
            />
          </div>

          <div className="inputBox">
            <input
              className="input"
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>

          <div className="inputBox">
            <input
              className="input"
              type="password"
              placeholder="Confirm New Password"
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="save-btn">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChangePassword;

import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

axios.defaults.withCredentials = true;

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return alert("Passwords do not match");
    }

    try {
      await axios.post(
        "http://localhost:3000/register",
        { fullName, email, dob, phone, password },
        { withCredentials: true }
      );

      alert("Registration successful!");
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.message || "Registration failed!");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}>
      
      <div className="card p-4 shadow-lg border-0" style={{ width: "800px", borderRadius: "16px" }}>
        <h3 className="signup-title text-center fw-bold mb-4 text-primary">Create Your Account</h3>

        <form onSubmit={handleSubmit}>
          <div className="row mb-3">
            <div className="col-md-6">
              <input type="text" placeholder="Full Name"
                className="form-control rounded-pill"
                value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            </div>

            <div className="col-md-6">
              <input type="email" placeholder="Email"
                className="form-control rounded-pill"
                value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <input type="date" className="form-control rounded-pill"
                value={dob} onChange={(e) => setDob(e.target.value)} required />
            </div>

            <div className="col-md-6">
              <input type="number" placeholder="Phone Number"
                className="form-control rounded-pill"
                value={phone} onChange={(e) => setPhone(e.target.value)} required />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <input type="password" placeholder="Password"
                className="form-control rounded-pill"
                value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>

            <div className="col-md-6">
              <input type="password" placeholder="Confirm Password"
                className="form-control rounded-pill"
                value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
            </div>
          </div>

          <div className="text-center">
            <button className="btn btn-primary px-4 rounded-pill fw-semibold" type="submit">
              Sign Up
            </button>
          </div>
        </form>

        <p className="text-center mt-3">
          Already have an account?{" "}
          <Link to="/login" className="text-dark fw-bold fs-5">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;

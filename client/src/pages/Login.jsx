import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../assets/css/login.css";
import logo from "../assets/images/logo.jpg";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/login",
        { email, password },
        {
          withCredentials: true,
        }
      );

      if (res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));

        window.dispatchEvent(new Event("user-updated"));

        navigate("/");
      } else {
        alert("Invalid credentials");
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("Email or Password incorrect");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card shadow-lg text-center">
        <div className="logo-circle">
          <img src={logo} alt="Logo" className="login-logo-img" />
        </div>

        <h4 className="fw-bold text-dark">Welcome Back</h4>
        <p className="small text-dark mb-4">
          Login to your account to continue.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            className="form-control mb-3"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            className="form-control mb-4"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>

        <p className="mt-4 text-dark">
          Don’t have an account?{" "}
          <Link to="/signup" className="fw-semibold text-dark">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

import { useState } from "react";
import axios from "axios";
import "../assets/css/login.css";
import logo from "../assets/images/logo.png";

axios.defaults.withCredentials = true;

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3000/auth/login", {
        email,
        password,
      });

      localStorage.setItem("user", JSON.stringify(res.data.user));

      window.dispatchEvent(new Event("user-updated"));

      alert("Login Successful!");

      window.location.href = "/admin/dashboard";
    } catch {
      alert("Invalid Email or Password!");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <img src={logo} className="auth-logo" alt="logo" />

        <h2 className="auth-title">Sign in to your account</h2>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              required
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="auth-btn">Sign In</button>

          <p className="switch-text">
            New User?{" "}
            <a href="/signup" className="switch-link">
              Create Account
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;

import { useState } from "react";
import axios from "axios";
import "../assets/css/login.css";
import logo from "../assets/images/logo.png";

axios.defaults.withCredentials = true;

function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:3000/auth/register", form);
      alert("Account Created!");
      window.location.href = "/login";
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong!");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <img src={logo} className="auth-logo" alt="logo" />

        <h2 className="auth-title">Create your account</h2>

        <form onSubmit={submit} className="auth-form">
          <div className="input-group">
            <label>Name</label>
            <input name="name" required onChange={handle} />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input name="email" type="email" required onChange={handle} />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input name="password" type="password" required onChange={handle} />
          </div>

          <button className="auth-btn">Sign Up</button>

          <p className="switch-text">
            Already have an account?{" "}
            <a href="/login" className="switch-link">
              Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../assets/css/style.css";
import logo from "../assets/images/logo.jpg";

function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("user");
      }
    }

    const updateUser = () => {
      const updatedUser = localStorage.getItem("user");
      setUser(updatedUser ? JSON.parse(updatedUser) : null);
    };

    window.addEventListener("user-updated", updateUser);
    return () => window.removeEventListener("user-updated", updateUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.dispatchEvent(new Event("user-updated"));
    navigate("/login");
  };

  return (
    <nav className="navbar glass-navbar navbar-expand-lg navbar-dark fixed-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img
            src={logo}
            alt="Logo"
            style={{ height: "40px", borderRadius: "50%" }}
          />
          <span className="fw-bold fs-4 text-white">AquaFlow</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto d-flex align-items-center gap-3">
            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold" to="/about">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold" to="/blog">
                Blog
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold" to="/contact">
                Contact
              </Link>
            </li>

            <Link className="nav-link text-white fw-semibold" to="/product">
              <i className="bi bi-cart3 me-1"></i> Cart
            </Link>

            {!user ? (
              <li className="nav-item">
                <button
                  className="btn btn-light fw-semibold px-3 py-1 rounded-pill"
                  onClick={() => navigate("/login")}
                >
                  <i className="bi bi-person-circle me-1"></i> Login / Signup
                </button>
              </li>
            ) : (
              <li className="nav-item dropdown d-flex align-items-center">
                <button
                  className="btn btn-outline-light rounded-circle profile-btn me-2"
                  id="profileDropdown"
                  data-bs-toggle="dropdown"
                >
                  <i className="bi bi-person-circle fs-5"></i>
                </button>

                <span className="text-white fw-semibold me-2">
                  Hi, {user.fullName.split(" ")[0]}
                </span>

                <ul className="dropdown-menu dropdown-menu-end profile-menu">
                  <li>
                    <Link className="dropdown-item" to="/profile">
                      <i className="bi bi-person me-2"></i> My Profile
                    </Link>
                  </li>

                  <li>
                    <Link className="dropdown-item" to="/order-place">
                      <i className="bi bi-bag-check me-2"></i> My Orders
                    </Link>
                  </li>

                  <li>
                    <Link className="dropdown-item" to="/product">
                      <i className="bi bi-cart3 me-2"></i> My Cart
                    </Link>
                  </li>

                  <li>
                    <hr className="dropdown-divider" />
                  </li>

                  <li>
                    <button
                      className="dropdown-item text-danger fw-semibold"
                      onClick={handleLogout}
                    >
                      <i className="bi bi-box-arrow-right me-2"></i> Logout
                    </button>
                  </li>
                </ul>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

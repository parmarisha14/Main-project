import React from "react";
import "../assets/css/footer.css";
import logo from "../assets/images/logo.jpg"; 

function Footer() {
  return (
    <footer className="footer-section text-light">
      <div className="container pb-5">
        <div className="row gy-4">

          <div className="col-md-3">
            <div className="d-flex align-items-center mb-3">
              <img src={logo} alt="AquaFlow Logo" className="footer-logo" />
              <h4 className="fw-bold mb-0 logo-text">AquaFlow</h4>
            </div>
            <p className="small opacity-75">
              Pure & Fresh Drinking Water Delivered At Your Home. Trusted,
              Hygienic, and Affordable Water Solutions.
            </p>
            <div className="d-flex mt-3">
              <input
                type="text"
                className="form-control rounded-pill me-2 px-3 py-2"
                placeholder="Enter your email"
              />
              <button className="btn signup-btn rounded-pill px-3 py-2">
                SignUp
              </button>
            </div>
          </div>

          <div className="col-md-3">
            <h5 className="fw-semibold mb-3">About Us</h5>
            <ul className="list-unstyled footer-links">
              <li><i className="bi bi-chevron-right me-2"></i>Why Choose Us</li>
              <li><i className="bi bi-chevron-right me-2"></i>Fresh Water Bottles</li>
              <li><i className="bi bi-chevron-right me-2"></i>Water Dispensers</li>
              <li><i className="bi bi-chevron-right me-2"></i>Cooler Services</li>
              <li><i className="bi bi-chevron-right me-2"></i>Contact Us</li>
              <li><i className="bi bi-chevron-right me-2"></i>Terms & Conditions</li>
            </ul>
          </div>

          <div className="col-md-3">
            <h5 className="fw-semibold mb-3">Business Hours</h5>
            <p><span>Mon - Friday:</span><br />09:00 am to 07:00 pm</p>
            <p><span>Saturday:</span><br />10:00 am to 05:00 pm</p>
            <p><span>Holiday:</span><br />Every Sunday</p>
          </div>

          <div className="col-md-3">
            <h5 className="fw-semibold mb-3">Contact Info</h5>
            <p><i className="bi bi-geo-alt me-2"></i>302, Navsari Municipal Corporation, Navsari School, Navsari</p>
            <p><i className="bi bi-telephone me-2"></i>+91 78523694102</p>
            <p><i className="bi bi-telephone me-2"></i>+91 9530785040</p>
            <p><i className="bi bi-envelope me-2"></i>aquaflow@gmail.com</p>
          </div>

        </div>

        <div className="text-center mt-5">
          <div className="d-flex justify-content-center gap-3">
            <a href="#" className="social-icon"><i className="bi bi-facebook"></i></a>
            <a href="#" className="social-icon"><i className="bi bi-twitter"></i></a>
            <a href="#" className="social-icon"><i className="bi bi-instagram"></i></a>
            <a href="#" className="social-icon"><i className="bi bi-linkedin"></i></a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;

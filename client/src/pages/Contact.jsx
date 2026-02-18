import React, { useState } from "react";
import "../assets/css/contact.css";
import axios from "axios";
function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/contact", form, {
        withCredentials: true,
      });
      alert("Message Sent Successfully!");
      setForm({
        name: "",
        email: "",
        mobile: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <section className="contact-section">
      <div className="container">
        <h5 className="text-center contact-subtitle">LET’S CONNECT</h5>
        <h2 className="text-center mb-5 fw-bold contact-title">
          Send Your Message
        </h2>
        <div className="row g-4">
          <div className="col-lg-7">
            <form
              className="contact-form shadow-sm p-4 rounded-4 bg-white"
              onSubmit={handleSubmit}
            >
              <div className="row g-3">
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Mobile"
                    value={form.mobile}
                    onChange={(e) =>
                      setForm({ ...form, mobile: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Subject"
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="col-12">
                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Leave a message here"
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    required
                  ></textarea>
                </div>
                <div className="col-12">
                  <button
                    type="submit"
                    className="btn btn-theme w-100 fw-semibold text-white"
                  >
                    Send Message
                  </button>
                </div>
              </div>
            </form>
          </div>
          <div className="col-lg-5">
            <div className="info-box mb-3">
              <i className="bi bi-geo-alt-fill info-icon"></i>
              <div>
                <h5 className="fw-bold text-dark">Address</h5>
                <p>
                  302, Navsari Municipal Corporation, Navsari School, Navsari
                </p>
              </div>
            </div>
            <div className="info-box mb-3">
              <i className="bi bi-envelope-fill info-icon"></i>
              <div>
                <h5 className="fw-bold text-dark">Mail Us</h5>
                <p>info@aquaflow.com</p>
              </div>
            </div>
            <div className="info-box mb-3">
              <i className="bi bi-telephone-fill info-icon"></i>
              <div>
                <h5 className="fw-bold text-dark">Telephone</h5>
                <p>9852637415</p>
              </div>
            </div>
            <div className="map-box">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.818775903037!2d72.9256!3d20.9436!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be112b674b47739%3A0x4a5bc9c35a5ad9!2sNavsari%20Municipal%20Corporation!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Contact;

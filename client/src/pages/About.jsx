import React from "react";
import "../assets/css/about.css";
import aboutImage from "../assets/images/about.png"; 
import personImage from "../assets/images/person.jpg";
function About() {
  return (
    <>
    <section className="about-section">
       <div className="about-container">
          <div className="about-image-wrapper">
             <span className="about-badge">Since 2005</span>
             <img
                src={aboutImage}
                alt="Mineral Water Supply"
                className="about-image"
                />
          </div>
          <div className="about-content">
             <h4 className="about-subtitle">About Our Company</h4>
             <h2 className="about-title">We Provide Pure & Fresh Mineral Water</h2>
             <p className="about-text">
                At AquaFlow, we deliver clean, safe, and high-quality mineral water
                to homes, offices, and industries. Our mission is to ensure every
                drop you drink is pure, refreshing, and full of health benefits.
             </p>
             <div className="about-features">
                <div className="feature-box">
                   <div className="feature-icon">💧</div>
                   <div>
                      <h5 className="feature-title">Satisfied Customers</h5>
                      <p className="feature-desc">
                         Delivering purity and satisfaction to thousands of customers daily.
                      </p>
                   </div>
                </div>
                <div className="feature-box">
                   <div className="feature-icon">🏆</div>
                   <div>
                      <h5 className="feature-title">Quality Certified</h5>
                      <p className="feature-desc">
                         Our water meets all BIS and WHO standards for mineral purity.
                      </p>
                   </div>
                </div>
             </div>
             <button className="about-btn">Learn More</button>
          </div>
       </div>
    </section>
    <section className="story-section">
       <div className="story-container">
          <div className="story-content">
             <h4 className="story-subtitle">Our Story</h4>
             <h2 className="story-title">Journey Towards Purity & Trust</h2>
             <p className="story-text">
                AquaFlow started as a small idea in 2005 — a vision to make clean
                drinking water available to everyone. Today, we are a trusted name
                in purified water supply across multiple cities.
             </p>
             <p className="story-text">
                Our success is built on eco-friendly production, advanced
                purification, and timely delivery backed by passionate people who
                care about your health and the planet.
             </p>
          </div>
          <div className="story-image-wrapper">
             <img
                src={personImage}
                alt="Our Story"
                className="story-image"
                />
          </div>
       </div>
    </section>
    </>
);
}
export default About;
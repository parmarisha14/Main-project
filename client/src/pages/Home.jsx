import React from "react";
import "../assets/css/style.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import BestImages from "../assets/images/best.jpg"
function Home() {
  return (
    <>
  
      <section id="home" className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            
            <div className="col-lg-6 hero-content">
              <h1 className="hero-title">Pure Water, Pure Life</h1>
              <p className="hero-subtitle">
                Premium mineral water delivered to your doorstep.
              </p>

              <button className="btn btn-custom btn-primary-custom me-3">
                Order Now
              </button>
              <button className="btn btn-custom btn-outline-light">
                Learn More
              </button>
            </div>

            <div className="col-lg-6 text-center">
              <i
                className="bi bi-water"
                style={{ fontSize: "18rem", color: "rgba(255,255,255,0.2)" }}
              ></i>
            </div>

          </div>
        </div>
      </section>

      
      <section id="features" className="features-section">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Our Features</h2>
          </div>

          <div className="row">
            <div className="col-md-3 col-sm-6 mb-4">
              <div className="feature-box">
                <i className="bi bi-patch-check feature-icon"></i>
                <h4 className="feature-title">ISO Certified</h4>
                <p className="feature-para">Meets international quality standards</p>
              </div>
            </div>

            <div className="col-md-3 col-sm-6 mb-4">
              <div className="feature-box">
                <i className="bi bi-leaf feature-icon"></i>
                <h4 className="feature-title">Eco-Friendly</h4>
                <p className="feature-para">100% recyclable packaging</p>
              </div>
            </div>

            <div className="col-md-3 col-sm-6 mb-4">
              <div className="feature-box">
                <i className="bi bi-clock feature-icon"></i>
                <h4 className="feature-title">24/7 Service</h4>
                <p className="feature-para">Available all day and night</p>
              </div>
            </div>

            <div className="col-md-3 col-sm-6 mb-4">
              <div className="feature-box">
                <i className="bi bi-shield-check feature-icon"></i>
                <h4 className="feature-title">Quality Assured</h4>
                <p className="feature-para">Multiple quality checks</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    
      <section id="about" className="about-section py-5">
        <div className="container">
          <div className="row align-items-center">

    
            <div className="col-lg-6 mb-4 mb-lg-0">
              <img
                src={BestImages}
                alt="Water Bottle"
                className="img-fluid about-img rounded shadow"
              />
            </div>

      
            <div className="col-lg-6">
              <h2 className="section-title mb-3">Why Our Water?</h2>
              <p className="about-text text-dark">
                Our water is naturally filtered and enriched with minerals,
                giving you the perfect balance of purity and taste.
              </p>

              <ul className="about-list">
                <li><i className="bi bi-droplet"></i> Natural Mineral Rich</li>
                <li><i className="bi bi-heart"></i> Healthy & Refreshing</li>
                <li><i className="bi bi-truck"></i> Fast Delivery</li>
              </ul>

              <button className="btn btn-custom btn-primary-custom mt-3">
                Know More
              </button>
            </div>

          </div>
        </div>
      </section>
      <section className="best-section">
  <div className="container best-content">
    <h2 className="text-center mb-4 fw-bold">Why We Are The Best</h2>
    <div className="row">

      <div className="col-md-4">
        <div className="best-card">
          <i className="bi bi-droplet-half" style={{ fontSize: "3rem" }}></i>
          <h4 className="mt-3">Pure & Natural</h4>
          <p>Fresh mineral water sourced from natural springs.</p>
        </div>
      </div>

      <div className="col-md-4">
        <div className="best-card">
          <i className="bi bi-lightning-charge" style={{ fontSize: "3rem" }}></i>
          <h4 className="mt-3">Fast Delivery</h4>
          <p>Quick door-to-door water bottle delivery.</p>
        </div>
      </div>

      <div className="col-md-4">
        <div className="best-card">
          <i className="bi bi-shield-lock" style={{ fontSize: "3rem" }}></i>
          <h4 className="mt-3">Safe & Hygienic</h4>
          <p>Sealed bottles with multi-stage purification.</p>
        </div>
      </div>

    </div>
  </div>
</section>

    </>
  );
}

export default Home;

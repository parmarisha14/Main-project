import React from "react";
import "../assets/css/blog.css";
import blog1 from "../assets/images/blog1.png";
import blog2 from "../assets/images/blog2.jpeg";
import blog3 from "../assets/images/blog3.jpg";
import blog4 from "../assets/images/blog4.jpg";
import blog5 from "../assets/images/blog5.jpg";
import blog7 from "../assets/images/blog7.jpg";
import blog8 from "../assets/images/blog8.jpg";
import blog9 from "../assets/images/blog9.jpg";
import blog10 from "../assets/images/blog10.avif";
function Blog() {
return (
  <section className="blog-section py-5">
   <div className="container">
      <h2 className="text-center fw-bold mb-5 blog-heading mt-5">
         💧 AquaFlow Blog Updates
      </h2>
      <div className="row g-4">
         <div className="col-md-4">
            <div className="blog-card">
               <div className="blog-img-wrap">
                  <img
                     src={blog1}
                     className="blog-img"
                     alt="Alkaline Water"
                     />
                  <span className="blog-date">
                  Jan 10, 2025
                  </span>
               </div>
               <div className="blog-content">
                  <h5>The Benefits of Alkaline Water</h5>
                  <p>
                     Discover why drinking alkaline water can improve your health,
                     boost energy, and maintain hydration.
                  </p>
               </div>
            </div>
         </div>
         <div className="col-md-4">
            <div className="blog-card">
               <div className="blog-img-wrap">
                  <img
                     src={blog2}
                     className="blog-img"
                     alt="Sustainability"
                     />
                  <span className="blog-date">
                  Jan 12, 2025
                  </span>
               </div>
               <div className="blog-content">
                  <h5>Sustainable Bottles for a Greener Future</h5>
                  <p>
                     Learn how reusable bottles help reduce plastic waste and save
                     our environment for future generations.
                  </p>
               </div>
            </div>
         </div>
         <div className="col-md-4">
            <div className="blog-card">
               <div className="blog-img-wrap">
                  <img
                     src={blog3}
                     className="blog-img"
                     alt="Hydration"
                     />
                  <span className="blog-date">
                  Jan 15, 2025
                  </span>
               </div>
               <div className="blog-content">
                  <h5>Hydration Tips for a Healthy Lifestyle</h5>
                  <p>
                     Staying hydrated is vital for your body. Here’s how much water
                     you really need daily.
                  </p>
               </div>
            </div>
         </div>
         <div className="col-md-4">
            <div className="blog-card">
               <div className="blog-img-wrap">
                  <img
                     src={blog4}
                     className="blog-img"
                     alt="Filter System"
                     />
                  <span className="blog-date">
                  Jan 18, 2025
                  </span>
               </div>
               <div className="blog-content">
                  <h5>Choosing the Right Water Filter System</h5>
                  <p>
                     From RO to UV filtration, understand which system best suits
                     your home or office needs.
                  </p>
               </div>
            </div>
         </div>
         <div className="col-md-4">
            <div className="blog-card">
               <div className="blog-img-wrap">
                  <img
                     src={blog5}
                     className="blog-img"
                     alt="Water Tech"
                     />
                  <span className="blog-date">
                  Jan 20, 2025
                  </span>
               </div>
               <div className="blog-content">
                  <h5>Technology Behind Modern Purifiers</h5>
                  <p>
                     Explore the science that ensures every drop of your water is
                     clean, pure, and safe.
                  </p>
               </div>
            </div>
         </div>
         <div className="col-md-4">
            <div className="blog-card">
               <div className="blog-img-wrap">
                  <img
                     src="https://images.unsplash.com/photo-1541963463532-d68292c34b19"
                     className="blog-img"
                     alt="Fitness"
                     />
                  <span className="blog-date">
                  Jan 22, 2025
                  </span>
               </div>
               <div className="blog-content">
                  <h5>Why Athletes Prefer Mineral Water</h5>
                  <p>
                     Mineral water provides essential nutrients that help athletes
                     recover faster and perform better.
                  </p>
               </div>
            </div>
         </div>
         <div className="col-md-4">
            <div className="blog-card">
               <div className="blog-img-wrap">
                  <img
                     src={blog8}
                     className="blog-img"
                     alt="Home Care"
                     />
                  <span className="blog-date">
                  Jan 24, 2025
                  </span>
               </div>
               <div className="blog-content">
                  <h5>Home Water Safety Checklist</h5>
                  <p>
                     Protect your family by following these simple home water
                     safety and hygiene steps.
                  </p>
               </div>
            </div>
         </div>
         <div className="col-md-4">
            <div className="blog-card">
               <div className="blog-img-wrap">
                  <img
                     src={blog7}
                     className="blog-img"
                     alt="Kids Health"
                     />
                  <span className="blog-date">
                  Jan 25, 2025
                  </span>
               </div>
               <div className="blog-content">
                  <h5>Hydration Tips for Kids</h5>
                  <p>
                     Ensure your kids drink enough water daily for proper growth,
                     energy, and focus.
                  </p>
               </div>
            </div>
         </div>
         <div className="col-md-4">
            <div className="blog-card">
               <div className="blog-img-wrap">
                  <img
                     src={blog9}
                     className="blog-img"
                     alt="Eco Friendly"
                     />
                  <span className="blog-date">
                  Jan 28, 2025
                  </span>
               </div>
               <div className="blog-content">
                  <h5>Eco-Friendly Water Packaging</h5>
                  <p>
                     A deep dive into eco-safe packaging trends shaping the future
                     of the water industry.
                  </p>
               </div>
            </div>
         </div>
         <div className="col-md-4">
            <div className="blog-card">
               <div className="blog-img-wrap">
                  <img
                     src={blog10}
                     className="blog-img"
                     alt="Awareness"
                     />
                  <span className="blog-date">
                  Jan 30, 2025
                  </span>
               </div>
               <div className="blog-content">
                  <h5>Water Awareness: Every Drop Counts</h5>
                  <p>
                     Learn how small changes in daily habits can help conserve
                     gallons of water each year.
                  </p>
               </div>
            </div>
         </div>
      </div>
   </div>
  </section>
);
}
export default Blog;
import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/profile.css";
import defaultPic from "../assets/images/profile.jpg";

axios.defaults.withCredentials = true;

export default function Profile() {
  const [user, setUser] = useState(null); 

  const fetchProfile = async () => {
    try {
      const res = await axios.get("http://localhost:3000/profile");

      if (res.data) {
        setUser(res.data.user || res.data); 
      }
    } catch (err) {
      console.error("Profile fetch error:", err);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (!user) {
    return <h2 className="text-center pt-5">Loading Profile...</h2>;
  }

  
  const userImage =
    user.image && user.image !== "" && !user.image.includes("undefined")
      ? `http://localhost:3000/${user.image}`
      : defaultPic;

  return (
    <div className="profile-wrapper">
      <h1 className="pt-5">Profile</h1>

      <div className="profile-box-main">
        <div className="profile-top-header">
          <h2>{user.fullName || "No Name"}</h2>

          <div className="d-flex gap-2">
            <button onClick={() => (window.location.href = "/edit-profile")}>
               Edit Profile
            </button>

            <button onClick={() => (window.location.href = "/change-password")}>
               Change Password
            </button>
          </div>
        </div>

        <div className="profile-flex">
          <div className="profile-left">
            <img src={userImage} className="profile-photo" alt="Profile" />
          </div>

          <div className="profile-right">
            <div className="info-row">
              <label>Full Name</label>
              <p>{user.fullName || "Not Provided"}</p>
            </div>

            <div className="info-row">
              <label>Email</label>
              <p>{user.email || "Not Provided"}</p>
            </div>

            <div className="info-row">
              <label>Gender</label>
              <p>{user.gender || "Not Provided"}</p>
            </div>

            <div className="info-row">
              <label>Date of Birth</label>
              <p>{user.dob || "Not Provided"}</p>
            </div>

            <div className="info-row">
              <label>Address</label>
              <p>{user.address || "Not Provided"}</p>
            </div>

            <div className="info-row">
              <label>Phone</label>
              <p>{user.phone || "Not Provided"}</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

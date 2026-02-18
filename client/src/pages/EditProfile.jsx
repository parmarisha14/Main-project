import React, { useState, useEffect } from "react";
import axios from "axios";
import "../assets/css/profile.css";

axios.defaults.withCredentials = true;

function EditProfile() {
  const [user, setUser] = useState({});
  const [preview, setPreview] = useState("");

  const fetchData = async () => {
    const res = await axios.get("http://localhost:3000/profile");
    setUser(res.data);
    setPreview(`http://localhost:3000/${res.data.image}`);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdate = async () => {
    const form = new FormData();

    form.append("fullName", user.fullName);
    form.append("email", user.email);
    form.append("phone", user.phone);
    form.append("gender", user.gender);
    form.append("dob", user.dob);
    form.append("address", user.address);

    if (user.newImage) {
      form.append("image", user.newImage);
    }

    await axios.put("http://localhost:3000/profile/update", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    window.location.href = "/profile";
  };

  return (
    <div className="profile-wrapper">
      <div className="profile-box-main">
        <div className="profile-top-header">
          <h2>Edit Profile</h2>
        </div>

        <div className="profile-flex">
          <div className="profile-left">
            <img src={preview} className="profile-photo" />
            <input
              type="file"
              onChange={(e) => {
                setUser({ ...user, newImage: e.target.files[0] });
                setPreview(URL.createObjectURL(e.target.files[0]));
              }}
            />
          </div>

          <div className="profile-right">
            <div className="info-row">
              <label>Full Name</label>
              <input
                value={user.fullName || ""}
                onChange={(e) => setUser({ ...user, fullName: e.target.value })}
              />
            </div>

            <div className="info-row">
              <label>Email</label>
              <input
                value={user.email || ""}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
              />
            </div>

            <div className="info-row">
              <label>Mobile No.</label>
              <input
                value={user.phone || ""}
                onChange={(e) => setUser({ ...user, phone: e.target.value })}
              />
            </div>

            <div className="info-row">
              <label>Gender</label>
              <select
                value={user.gender || ""}
                onChange={(e) => setUser({ ...user, gender: e.target.value })}
              >
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>

            <div className="info-row">
              <label>Date of Birth</label>
              <input
                type="date"
                value={user.dob || ""}
                onChange={(e) => setUser({ ...user, dob: e.target.value })}
              />
            </div>

            <div className="info-row">
              <label>Address</label>
              <textarea
                rows="3"
                value={user.address || ""}
                onChange={(e) => setUser({ ...user, address: e.target.value })}
              ></textarea>
            </div>
          </div>
        </div>

        <div className="profile-buttons">
          <button className="save" onClick={handleUpdate}>SAVE</button>
          <button className="cancel" onClick={() => (window.location.href = "/profile")}>
            CANCEL
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditProfile;

import React, { useState, useEffect } from "react";
import axios from "axios";
import "../assets/css/AddCategory.css";

function AddCategory() {
  const [categoryName, setCategoryName] = useState("");
  const [categories, setCategories] = useState([]);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/category");
      setCategories(res.data);
    } catch (err) {
      console.log("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!categoryName) return alert("Enter category name");

    try {
      await axios.post("http://localhost:3000/api/category/add", {
        categoryName,
      });

      setCategoryName("");
      fetchCategories();
      alert("Category added!");
    } catch (err) {
      alert(err.response?.data?.message || "Error adding category");
    }
  };

  return (
    <div className="cat-wrapper">
      <div className="cat-card">
        <h2 className="cat-title">Add Category</h2>

        <form onSubmit={handleAdd} className="cat-form">
          <input
            type="text"
            className="cat-input"
            placeholder="Enter Category Name"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
          />

          <button type="submit" className="cat-btn">
            Add Category
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddCategory;

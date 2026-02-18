import React, { useState, useEffect } from "react";
import axios from "axios";
import "../assets/css/AddSubcategory.css";

function AddSubCategory() {
  const [categories, setCategories] = useState([]);
  const [subCategoryName, setSubCategoryName] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/category")
      .then((res) => setCategories(res.data))
      .catch((err) => console.log("Error fetching categories:", err));
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!subCategoryName || !selectedCategory)
      return alert("All fields are required");

    try {
      await axios.post("http://localhost:3000/api/subcategory/add", {
        subCategoryName,
        categoryId: selectedCategory,
      });

      setSubCategoryName("");
      setSelectedCategory("");
      alert("SubCategory added successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Error adding subcategory");
    }
  };

  return (
    <div className="subcat-wrapper">
      <div className="subcat-card">
        <h2 className="subcat-title">Add Subcategory</h2>

        <form onSubmit={handleAdd} className="subcat-form">
          <select
            className="subcat-input"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.categoryName}
              </option>
            ))}
          </select>

          <input
            type="text"
            className="subcat-input"
            placeholder="Enter SubCategory Name"
            value={subCategoryName}
            onChange={(e) => setSubCategoryName(e.target.value)}
          />

          <button type="submit" className="subcat-btn">
            Add Subcategory
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddSubCategory;

import React, { useState, useEffect } from "react";
import axios from "axios";

function ViewSubCategories() {
  const [subCategories, setSubCategories] = useState([]);

  const fetchSubCategories = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/subcategory");
      setSubCategories(res.data);
    } catch (err) {
      console.log("Error fetching subcategories:", err);
    }
  };

  useEffect(() => {
    fetchSubCategories();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await axios.delete(`http://localhost:3000/api/subcategory/${id}`);
      fetchSubCategories();
    } catch (err) {
      alert("Error deleting subcategory");
    }
  };

  return (
    <div className="container mt-4">
      <h3>All SubCategories</h3>
      <div className="table-responsive">
        <table className="table table-bordered text-center">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>SubCategory Name</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {subCategories.length === 0 ? (
              <tr>
                <td colSpan="4">No subcategories found</td>
              </tr>
            ) : (
              subCategories.map((sub, index) => (
                <tr key={sub._id}>
                  <td>{index + 1}</td>
                  <td>{sub.subCategoryName}</td>
                  <td>{sub.categoryId?.categoryName || "N/A"}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(sub._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ViewSubCategories;

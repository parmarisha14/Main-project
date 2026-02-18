import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/Products.css";
import { useNavigate } from "react-router-dom";

function ProductsPage() {

  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");

  const navigate = useNavigate();

  // Load Categories
  useEffect(() => {
    axios.get("http://localhost:3000/api/category")
      .then((res) => {
        console.log("Categories:", res.data);  // DEBUG
        setCategories(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  // Load Subcategories
  useEffect(() => {
    if (!selectedCategory) {
      setSubCategories([]);
      return;
    }

    axios.get(`http://localhost:3000/api/subcategory/${selectedCategory}`)
      .then((res) => {
        console.log("Subcategories:", res.data); // DEBUG
        setSubCategories(res.data);
      })
      .catch((err) => console.error(err));
  }, [selectedCategory]);

  // Load Products
  useEffect(() => {
    let url = "http://localhost:3000/api/products";

    if (selectedSubCategory) url += `?subCategory=${selectedSubCategory}`;
    else if (selectedCategory) url += `?category=${selectedCategory}`;

    axios.get(url)
      .then((res) => {
        console.log("Products:", res.data); // DEBUG
        setProducts(res.data);
      })
      .catch((err) => console.error(err));
  }, [selectedCategory, selectedSubCategory]);

  return (
    <div className="products-wrapper">

      <h2 className="page-title">All Products</h2>

      {/* Category Buttons */}
      <div className="filter-box">
        {categories.map((cat) => (
          <button
            key={cat._id}
            className={`filter-btn ${selectedCategory === cat._id ? "active" : ""}`}
            onClick={() => {
              setSelectedCategory(cat._id);
              setSelectedSubCategory("");
            }}
          >
            {cat.categoryName}
          </button>
        ))}
      </div>

      {/* Subcategory Buttons */}
      {subCategories.length > 0 && (
        <div className="filter-box sub-cat-box">
          {subCategories.map((sub) => (
            <button
              key={sub._id}
              className={`sub-btn ${selectedSubCategory === sub._id ? "active" : ""}`}
              onClick={() => setSelectedSubCategory(sub._id)}
            >
              {sub.subCategoryName}
            </button>
          ))}
        </div>
      )}

      {/* Product Grid */}
      <div className="product-grid">
        {products.length === 0 ? (
          <p className="no-product">No Products Available</p>
        ) : (
          products.map((p) => (
            <div className="prod-card" key={p._id}>
              <div className="img-box" onClick={() => navigate(`/product/${p._id}`)}>
                <img
                  src={`http://localhost:3000/${p.images?.[0]?.replace(/\\/g, "/")}`}
                  alt={p.name}
                />
              </div>

              <h3 className="prod-title">{p.name}</h3>

              <div className="price-box">
                <span className="sell-price">₹{p.sellingPrice}</span>
                <span className="mrp">₹{p.price}</span>
                <span className="discount">{Math.round(((p.price - p.sellingPrice) / p.price) * 100)}% OFF</span>
              </div>

              <div className="btn-area">
                <button className="view-btn" onClick={() => navigate(`/product/${p._id}`)}>
                  View Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default ProductsPage;

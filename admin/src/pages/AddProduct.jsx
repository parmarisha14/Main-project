import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/AddProduct.css";

const AddProduct = () => {
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    subCategory: "",
    price: "",
    sellingPrice: "",
    discount: "",
    brand: "",
    modelNumber: "",
    stock: "",
    bottleSize: "",
    images: [],
  });
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/category")
      .then((res) => setCategories(res.data))
      .catch(() => setError("Cannot load categories"));
  }, []);

  useEffect(() => {
    if (!formData.category) {
      setSubCategories([]);
      return;
    }
    axios
      .get(`http://localhost:3000/api/subcategory/${formData.category}`)
      .then((res) => setSubCategories(res.data))
      .catch(() => setError("Cannot load subcategories"));
  }, [formData.category]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "images") {
      setFormData({ ...formData, images: Array.from(files) });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        if (key === "images") {
          formData.images.forEach((file) => data.append("images", file));
        } else {
          data.append(key, formData[key]);
        }
      });

      const res = await axios.post("http://localhost:3000/api/products", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Product added successfully!");
      console.log(res.data);

      setFormData({
        name: "",
        description: "",
        category: "",
        subCategory: "",
        price: "",
        sellingPrice: "",
        discount: "",
        brand: "",
        modelNumber: "",
        stock: "",
        bottleSize: "",
        images: [],
      });

      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to add product");
    }
  };

  return (
    <div className="add-product-wrapper">
      <div className="add-product-card">
        <h2 className="card-title">Add Product</h2>

        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleSubmit} className="add-product-form">
          <input
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.categoryName}
              </option>
            ))}
          </select>

          <select
            name="subCategory"
            value={formData.subCategory}
            onChange={handleChange}
            required
          >
            <option value="">Select Subcategory</option>
            {subCategories.map((s) => (
              <option key={s._id} value={s._id}>
                {s.subCategoryName}
              </option>
            ))}
          </select>

          <input
            type="number"
            name="price"
            placeholder="MRP Price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="sellingPrice"
            placeholder="Selling Price"
            value={formData.sellingPrice}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="discount"
            placeholder="Discount %"
            value={formData.discount}
            onChange={handleChange}
          />

          <input
            name="brand"
            placeholder="Brand"
            value={formData.brand}
            onChange={handleChange}
          />

          <input
            name="modelNumber"
            placeholder="Model Number"
            value={formData.modelNumber}
            onChange={handleChange}
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={formData.stock}
            onChange={handleChange}
            required
          />

          <input
            name="bottleSize"
            placeholder="Bottle Size (e.g. 1L, 500ml)"
            value={formData.bottleSize}
            onChange={handleChange}
          />

          <input type="file" name="images" multiple onChange={handleChange} />

          <button type="submit" className="submit-btn">
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;

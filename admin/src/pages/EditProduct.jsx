import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    subCategory: "",
    price: "",
    sellingPrice: "",
    bottleSize: "",
    discount: "",
    brand: "",
    modelNumber: "",
    stock: "",
    images: [],
  });

  useEffect(() => {
    axios.get(`http://localhost:3000/api/products/${id}`).then((res) => {
      const data = res.data;
      setFormData({
        ...data,
        category: data.category?._id || "",
        subCategory: data.subCategory?._id || "",
        images: [],
      });
    });
    axios.get("http://localhost:3000/api/category").then((res) => {
      setCategories(res.data);
    });
  }, [id]);

  useEffect(() => {
    if (!formData.category) return;
    axios
      .get(`http://localhost:3000/api/subcategory/${formData.category}`)
      .then((res) => setSubCategories(res.data));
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
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (key === "images") {
        formData.images.forEach((file) => data.append("images", file));
      } else {
        data.append(key, formData[key]);
      }
    });
    try {
      await axios.put(`http://localhost:3000/api/products/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Product updated successfully!");
      navigate("/admin/products/view-products");
    } catch (err) {
      alert("Failed to update product");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm p-4">
        <h2 className="mb-4 text-center">Edit Product</h2>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                placeholder="Product Name"
                required
              />
            </div>
            <div className="col-md-6">
              <input
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                className="form-control"
                placeholder="Brand"
              />
            </div>
            <div className="col-md-6">
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.categoryName}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-6">
              <select
                name="subCategory"
                value={formData.subCategory}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="">Select Subcategory</option>
                {subCategories.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.subCategoryName}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-4">
              <input
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                className="form-control"
                placeholder="MRP Price"
              />
            </div>
            <div className="col-md-4">
              <input
                name="sellingPrice"
                type="number"
                value={formData.sellingPrice}
                onChange={handleChange}
                className="form-control"
                placeholder="Selling Price"
              />
            </div>
            <div className="col-md-4">
              <input
                name="discount"
                type="number"
                value={formData.discount}
                onChange={handleChange}
                className="form-control"
                placeholder="Discount %"
              />
            </div>
            <div className="col-md-6">
              <input
                name="bottleSize"
                value={formData.bottleSize}
                onChange={handleChange}
                className="form-control"
                placeholder="Bottle Size"
              />
            </div>
            <div className="col-md-6">
              <input
                name="modelNumber"
                value={formData.modelNumber}
                onChange={handleChange}
                className="form-control"
                placeholder="Model Number"
              />
            </div>
            <div className="col-md-6">
              <input
                name="stock"
                type="number"
                value={formData.stock}
                onChange={handleChange}
                className="form-control"
                placeholder="Stock"
              />
            </div>
            <div className="col-md-6">
              <input
                type="file"
                name="images"
                multiple
                onChange={handleChange}
                className="form-control"
              />
            </div>
            <div className="col-12">
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="form-control"
                rows="4"
                placeholder="Description"
              ></textarea>
            </div>
          </div>
          <div className="text-center mt-4">
            <button type="submit" className="btn btn-success px-4">
              Update Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;

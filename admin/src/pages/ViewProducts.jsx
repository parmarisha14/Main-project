import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/ViewProducts.css";
import { useNavigate } from "react-router-dom";

const ViewProducts = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const fetchProducts = () => {
    axios
      .get("http://localhost:3000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error fetching products", err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);


  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await axios.delete(`http://localhost:3000/api/products/${id}`);
      alert("Product deleted successfully!");
      fetchProducts(); 
    } catch (err) {
      console.error(err);
      alert("Failed to delete product");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">All Products</h2>
      <div className="table-responsive shadow rounded">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr className="text-center">
              <th>Image</th>
              <th>Product</th>
              <th>Category</th>
              <th>SubCategory</th>
              <th>Brand</th>
              <th>MRP Price</th>
              <th>Selling Price</th>
              <th>Bottle Size</th>
              <th>Stock</th>
              <th>Discount</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.length > 0 ? (
              products.map((p) => (
                <tr key={p._id} className="text-center">
                  <td>
                    {p.images && p.images.length > 0 ? (
                      <img
                        src={`http://localhost:3000/${p.images[0]}`}
                        alt={p.name}
                        style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "8px" }}
                      />
                    ) : (
                      <span className="text-muted">No Image</span>
                    )}
                  </td>
                  <td>{p.name}</td>
                  <td>{p.category?.categoryName}</td>
                  <td>{p.subCategory?.subCategoryName}</td>
                  <td>{p.brand || "-"}</td>
                  <td>₹{p.price}</td>
                  <td>₹{p.sellingPrice}</td>
                  <td>{p.bottleSize || "-"}</td>
                  <td>{p.stock}</td>
                  <td>{p.discount}%</td>
                  <td>
                    <button
                      className="btn btn-sm btn-primary me-1"
                      onClick={() => navigate(`/admin/products/edit-product/${p._id}`)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(p._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="11" className="text-center text-muted">
                  No products available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewProducts;

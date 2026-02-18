import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../assets/css/ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) return <p className="loading">Loading...</p>;

  const discount = Math.round(
    ((product.price - product.sellingPrice) / product.price) * 100
  );

  const addToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = cart.find((item) => item.id === product._id);

    if (exists) exists.qty += 1;
    else
      cart.push({
        id: product._id,
        name: product.name,
        price: product.sellingPrice,
        image: product.images[0],
        qty: 1,
      });

    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/cart");
  };

  return (
    <div className="product-details-page mt-5">
      <div className="details-container">
        <div className="left-image-box">
          <img
            src={`http://localhost:3000/${product.images[0].replace(/\\/g, "/")}`}
            alt={product.name}
            className="main-image"
          />
        </div>

        <div className="right-info-box">
          <h2>{product.name}</h2>
          <p>{product.description}</p>

          <div className="price-section">
            <span className="selling-price">₹{product.sellingPrice}</span>
            <span className="mrp">₹{product.price}</span>
            {discount > 0 && <span className="discount">{discount}% OFF</span>}
          </div>

          <p className="delivery-label">🚚 Free Delivery</p>

          <button className="add-cart-btn" onClick={addToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;

import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "../assets/css/OrderPlace.css";

const OrderPlace = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { cartItems: initialCartItems = [], total: initialTotal = 0 } = location.state || {};

  const [cartItems, setCartItems] = useState(initialCartItems);
  const [total, setTotal] = useState(initialTotal);
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const newTotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    setTotal(newTotal);
  }, [cartItems]);

  const handlePlaceOrder = async () => {
    if (!address.trim()) {
      alert("Please enter your shipping address");
      return;
    }
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setLoading(true);

    try {
      const itemsToSend = cartItems.map(item => ({
        name: item.name,
        price: item.price,
        qty: item.qty,
        image: item.image,
      }));

      const res = await axios.post(
        "http://localhost:3000/api/orders",
        {
          items: itemsToSend,
          totalAmount: total,
          address,
        },
        { withCredentials: true }
      );

      if (res.data.success) {
        const orderData = {
          id: res.data.order._id,
          status: res.data.order.status || "Pending",
          items: res.data.order.items,
          totalAmount: res.data.order.totalAmount,
        };
        localStorage.setItem("lastOrder", JSON.stringify(orderData));

        alert(`✅ Order placed successfully! Order ID: ${res.data.order._id}`);
        localStorage.removeItem("cart");
        navigate("/thank-you");
      } else {
        alert(res.data.message || "⚠ Failed to place order");
      }
    } catch (err) {
      console.error("Order Error:", err.response?.data || err);
      alert("❌ Something went wrong! Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="order-container">
      <h2 className="order-title mt-5" >🧾 Review & Confirm Your Order</h2>

      <div className="order-content">
        <div className="order-left">
          {cartItems.length === 0 ? (
            <p className="empty-cart">Your cart is empty.</p>
          ) : (
            cartItems.map((item, index) => (
              <div key={index} className="cart-item-card">
                <div className="cart-item-row">
                  <div className="cart-item-image">
                    <img
                      src={`http://localhost:3000/${item.image}`}
                      alt={item.name}
                    />
                  </div>
                  <div className="cart-item-info">
                    <h5>{item.name}</h5>
                    <p>Quantity: <b>{item.qty}</b></p>
                    <p>Total: ₹{item.price * item.qty}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="order-right">
          <div className="order-summary-card">
            <h5>📍 Shipping Address</h5>
            <textarea
              rows="4"
              placeholder="Enter your full address..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />

            <h5>Total Amount</h5>
            <h2>₹{total}</h2>

            <button onClick={handlePlaceOrder} disabled={loading || cartItems.length === 0}>
              {loading ? "Placing Order..." : "Confirm Order"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPlace;

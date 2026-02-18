import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../assets/css/Cart.css";

function Cart() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);

    axios
      .get("http://localhost:3000/api/user/me", { withCredentials: true })
      .then((res) => setUser(res.data))
      .catch(() => {});
  }, []);

  const handleQtyChange = (id, type) => {
    const updated = cart.map((item) => {
      if (item.id === id) {
        let qty = type === "inc" ? item.qty + 1 : item.qty - 1;
        if (qty < 1) qty = 1;
        return { ...item, qty };
      }
      return item;
    });

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const handleRemove = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const goToOrderPage = () => {
    navigate("/order-place", {
      state: { cartItems: cart, total },
    });
  };

  return (
    <div className="cart-wrapper">
      <h2 className="cart-header">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p className="empty">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-box" key={item.id}>
                <img
                  src={`http://localhost:3000/${item.image}`}
                  alt={item.name}
                  className="cart-img"
                />

                <div className="cart-details">
                  <h3
                    className="item-name"
                    style={{ cursor: "pointer", color: "#0077b6" }}
                    onClick={() => navigate(`/product/${item.id}`)}
                  >
                    {item.name}
                  </h3>

                  <p className="price">₹{item.price}</p>

                  <div className="qty-section">
                    <button onClick={() => handleQtyChange(item.id, "dec")}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => handleQtyChange(item.id, "inc")}>+</button>
                  </div>

                  <p className="subtotal">Subtotal: ₹{item.price * item.qty}</p>
                </div>

                <button className="remove" onClick={() => handleRemove(item.id)}>
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="cart-footer">
            <h2>Total: ₹{total}</h2>
            <button className="checkout-btn" onClick={goToOrderPage}>
              Proceed to Order →
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;

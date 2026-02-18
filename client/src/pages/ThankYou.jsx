import React, { useEffect, useState } from "react";

export default function ThankYou() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const lastOrder = JSON.parse(localStorage.getItem("lastOrder"));
    setOrder(lastOrder);
  }, []);

  if (!order) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <h1>No order found!</h1>
        <a href="/">Go Back Home</a>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>🎉 Your Order is Confirmed!</h1>
      <p>Thank you for your order 🙏</p>
      <p>Order ID: {order.id}</p>
      <p>Status: {order.status}</p>
      <p>Total Amount: ₹{order.totalAmount}</p>

      <a href="/">Go Back Home</a>
    </div>
  );
}

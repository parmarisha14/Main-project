import React, { useEffect, useState } from "react";
import axios from "axios";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:3000/api/my-orders", {
        withCredentials: true,
      });
      setOrders(res.data.orders);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="container my-4">
      <h2 className="mb-4 text-center">My Orders</h2>
      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : orders.length === 0 ? (
        <p className="text-center">You have not placed any orders yet.</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="card mb-3 shadow-sm">
            <div className="card-header d-flex justify-content-between align-items-center">
              <div>
                <strong>Order ID:</strong> {order.orderId}
              </div>
              <span
                className={`badge ${
                  order.status === "confirmed"
                    ? "bg-success"
                    : "bg-warning text-dark"
                }`}
              >
                {order.status.toUpperCase()}
              </span>
            </div>
            <div className="card-body">
              <h5>Shipping Address:</h5>
              <p>{order.address}</p>
              <h5>Items:</h5>
              <div className="row">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="col-md-4 d-flex align-items-center mb-2"
                  >
                    <img
                      src={`http://localhost:3000/${item.image}`}
                      alt={item.name}
                      className="img-fluid rounded me-2"
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "cover",
                      }}
                    />
                    <div>
                      {item.name} <br />
                      {item.qty} x ₹{item.price} = ₹{item.qty * item.price}
                    </div>
                  </div>
                ))}
              </div>
              <h5 className="mt-3">Total Amount: ₹{order.totalAmount}</h5>
              {order.status === "confirmed" && (
                <p className="text-success mt-2">✅ Your order is confirmed!</p>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyOrders;

import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3000/api/admin/orders", {
        withCredentials: true,
      });

      const ordersData = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.orders)
        ? res.data.orders
        : [];
      setOrders(ordersData);
    } catch (err) {
      console.error(err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      await axios.put(
        `http://localhost:3000/api/admin/orders/${orderId}`,
        { status },
        { withCredentials: true }
      );
      loadOrders();
    } catch (err) {
      console.error(err.response?.data || err);
    }
  };

  const deleteOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    try {
      await axios.delete(`http://localhost:3000/api/admin/orders/${orderId}`, {
        withCredentials: true,
      });
      loadOrders();
    } catch (err) {
      console.error(err.response?.data || err);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">All Orders</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover text-center align-middle">
            <thead className="table-dark">
              <tr>
                <th>Order ID</th>
                <th>User</th>
                <th>Items</th>
                <th>Total</th>
                <th>Address</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center text-danger">
                    No Orders Found
                  </td>
                </tr>
              ) : (
                orders.map((o) => (
                  <tr key={o._id}>
                    <td>{o._id}</td>
                    <td>{o.user?.fullName || "Guest"}</td>
                    <td>
                      {o.items.map((i, idx) => (
                        <div key={idx}>
                          {i.name} × {i.qty}
                        </div>
                      ))}
                    </td>
                    <td>₹{o.totalAmount}</td>
                    <td>{o.address}</td>
                    <td>{o.status}</td>
                    <td>{new Date(o.createdAt).toLocaleString()}</td>
                    <td>
                      {o.status !== "Delivered" && (
                        <>
                          <button
                            className="btn btn-sm btn-primary me-1 mb-1"
                            onClick={() => updateStatus(o._id, "Processing")}
                          >
                            Processing
                          </button>
                          <button
                            className="btn btn-sm btn-success me-1 mb-1"
                            onClick={() => updateStatus(o._id, "Delivered")}
                          >
                            Confirm
                          </button>
                        </>
                      )}
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteOrder(o._id)}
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
      )}
    </div>
  );
}

export default AdminOrders;

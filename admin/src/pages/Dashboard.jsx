import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    confirmedOrders: 0,
    totalProducts: 0,
    totalCategories: 0,
    totalUsers: 0,
    totalMessages: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const resOrders = await axios.get("http://localhost:3000/api/admin/orders", {
          withCredentials: true,
        });
        const resProducts = await axios.get("http://localhost:3000/api/products");
        const resCategories = await axios.get("http://localhost:3000/api/category");
        const resUsers = await axios.get("http://localhost:3000/users");
        const resMessages = await axios.get("http://localhost:3000/contact/messages");

        const orders = Array.isArray(resOrders.data)
          ? resOrders.data
          : Array.isArray(resOrders.data.orders)
          ? resOrders.data.orders
          : [];

        const pendingOrders = orders.filter((o) => o.status === "Pending").length;
        const confirmedOrders = orders.filter((o) => o.status === "Delivered").length;

        const products = Array.isArray(resProducts.data)
          ? resProducts.data
          : Array.isArray(resProducts.data.products)
          ? resProducts.data.products
          : [];

        const categories = Array.isArray(resCategories.data)
          ? resCategories.data
          : Array.isArray(resCategories.data.categories)
          ? resCategories.data.categories
          : [];

        const users = Array.isArray(resUsers.data)
          ? resUsers.data
          : Array.isArray(resUsers.data.users)
          ? resUsers.data.users
          : [];

        const messages = Array.isArray(resMessages.data)
          ? resMessages.data
          : Array.isArray(resMessages.data.messages)
          ? resMessages.data.messages
          : [];

        setStats({
          totalOrders: orders.length,
          pendingOrders,
          confirmedOrders,
          totalProducts: products.length,
          totalCategories: categories.length,
          totalUsers: users.length,
          totalMessages: messages.length,
        });
      } catch (err) {
        console.error("Error fetching stats:", err);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Admin Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p>{stats.totalOrders}</p>
        </div>
        <div className="stat-card pending">
          <h3>Pending Orders</h3>
          <p>{stats.pendingOrders}</p>
        </div>
        <div className="stat-card confirmed">
          <h3>Confirmed Orders</h3>
          <p>{stats.confirmedOrders}</p>
        </div>
        <div className="stat-card">
          <h3>Total Products</h3>
          <p>{stats.totalProducts}</p>
        </div>
        <div className="stat-card">
          <h3>Total Categories</h3>
          <p>{stats.totalCategories}</p>
        </div>
        <div className="stat-card">
          <h3>Total Users</h3>
          <p>{stats.totalUsers}</p>
        </div>
        <div className="stat-card">
          <h3>Total Messages</h3>
          <p>{stats.totalMessages}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

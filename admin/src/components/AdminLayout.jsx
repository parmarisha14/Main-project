import React from "react";
import { Link, Outlet } from "react-router-dom";
import logo from "../assets/images/logo.png";

export default function AdminLayout() {
  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>

      {/* Sidebar */}
      <aside className="bg-dark text-white p-3" style={{ width: 250 }}>
        <div className="text-center mb-4">
          <img src={logo} width="120" alt="logo" />
          <h5 className="mt-2">Admin Panel</h5>
        </div>

        <ul className="nav flex-column">

          {/* Dashboard */}
          <li className="nav-item">
            <Link to="/admin/dashboard" className="nav-link text-white">
              Dashboard
            </Link>
          </li>

          {/* Category Section */}
          <li className="text-secondary mt-3">Categories</li>

          <li>
            <Link
              to="/admin/category/add-category"
              className="nav-link text-white ps-3"
            >
              Add Category
            </Link>
          </li>

          <li>
            <Link
              to="/admin/category/view-categories"
              className="nav-link text-white ps-3"
            >
              View Categories
            </Link>
          </li>

          {/* Subcategory Section */}
          <li className="text-secondary mt-3">Subcategories</li>

          <li>
            <Link
              to="/admin/subcategory/add-subcategory"
              className="nav-link text-white ps-3"
            >
              Add Subcategory
            </Link>
          </li>

          <li>
            <Link
              to="/admin/subcategory/view-subcategories"
              className="nav-link text-white ps-3"
            >
              View Subcategories
            </Link>
          </li>

          {/* Products */}
          <li className="text-secondary mt-3">Products</li>

          <li>
            <Link
              to="/admin/products/add-product"
              className="nav-link text-white ps-3"
            >
              Add Product
            </Link>
          </li>

          <li>
            <Link
              to="/admin/products/view-products"
              className="nav-link text-white ps-3"
            >
              View Products
            </Link>
          </li>

          {/* Users */}
          <li className="text-secondary mt-3">Users</li>

          <li>
            <Link
              to="/admin/auth/view-users"
              className="nav-link text-white ps-3"
            >
              View Users
            </Link>
          </li>

          {/* Orders */}
          <li className="text-secondary mt-3">Orders</li>

          <li>
            <Link
              to="/admin/orders"
              className="nav-link text-white ps-3"
            >
              Order List
            </Link>
          </li>

          {/* Messages */}
          <li className="text-secondary mt-3">Messages</li>

          <li>
            <Link
              to="/admin/contact/messages"
              className="nav-link text-white ps-3"
            >
              Contact Messages
            </Link>
          </li>

        </ul>
      </aside>

      <main className="flex-grow-1 p-4 bg-light">
        <Outlet />
      </main>
    </div>
  );
}

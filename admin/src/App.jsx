import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import AdminLayout from "./components/AdminLayout";

import Dashboard from "./pages/Dashboard";
import AddProduct from "./pages/AddProduct";
import ViewProducts from "./pages/ViewProducts";
import EditProduct from "./pages/EditProduct";
import ViewUsers from "./pages/ViewUsers";
import ContactMessages from "./pages/ViewContactMessages";

import AddCategory from "./pages/AddCategory";
import ViewCategories from "./pages/ViewCategories";

import AddSubcategory from "./pages/AddSubcategory";
import ViewSubcategories from "./pages/ViewSubcategories";

import AdminOrders from "./pages/AdminOrders";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products/add-product" element={<AddProduct />} />
          <Route path="products/view-products" element={<ViewProducts />} />
          <Route path="products/edit-product/:id" element={<EditProduct />} />
          <Route path="auth/view-users" element={<ViewUsers />} />
          <Route path="contact/messages" element={<ContactMessages />} />
          <Route path="category/add-category" element={<AddCategory />} />
          <Route path="category/view-categories" element={<ViewCategories />} />
          <Route
            path="subcategory/add-subcategory"
            element={<AddSubcategory />}
          />
          <Route
            path="subcategory/view-subcategories"
            element={<ViewSubcategories />}
          />
          <Route path="orders" element={<AdminOrders />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

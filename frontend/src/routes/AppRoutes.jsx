import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "../pages/public/Home";
import About from "../pages/public/About";
import Menu from "../pages/public/Menu";
import RestaurantDetail from "../pages/public/RestaurantDetail";
import Contact from "../pages/public/Contact";
import Login from "../pages/public/Login";
import Register from "../pages/public/Register";
import Cart from "../pages/customer/Cart";
import Checkout from "../pages/customer/Checkout";
import TrackOrder from "../pages/customer/TrackOrder";
import CustomerDashboard from "../pages/customer/CustomerDashboard";
import Profile from "../pages/customer/Profile";
import ProtectedRoute from "./ProtectedRoute";
import Offers from "../pages/customer/Offers";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/restaurant/:id" element={<RestaurantDetail />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/track-order" element={<TrackOrder />} />
      <Route path="/offers" element={<Offers />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <CustomerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;

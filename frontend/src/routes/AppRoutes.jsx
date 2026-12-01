// ============================================================================
// Application Routing Configuration
// Centralized routes with MainLayout, ArtisanLayout, AdminLayout and ProtectedRoute
// ============================================================================

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

// Layouts
import MainLayout from '../layouts/MainLayout';
import ArtisanLayout from '../layouts/ArtisanLayout';
import AdminLayout from '../layouts/AdminLayout';

// Public Pages
import Home from '../pages/public/Home';
import Products from '../pages/public/Products';
import ProductDetails from '../pages/public/ProductDetails';
import Artisans from '../pages/public/Artisans';
import ArtisanProfile from '../pages/public/ArtisanProfile';
import Stories from '../pages/public/Stories';
import StoryDetails from '../pages/public/StoryDetails';
import About from '../pages/public/About';
import Login from '../pages/public/Login';
import Register from '../pages/public/Register';
import ExploreMap from '../pages/public/ExploreMap';

// Customer Pages
import Cart from '../pages/customer/Cart';
import Wishlist from '../pages/customer/Wishlist';
import Checkout from '../pages/customer/Checkout';
import Orders from '../pages/customer/Orders';
import OrderDetails from '../pages/customer/OrderDetails';
import CustomerDashboard from '../pages/customer/CustomerDashboard';

// Artisan Portal Pages
import ArtisanDashboard from '../pages/artisan/ArtisanDashboard';
import MyProducts from '../pages/artisan/MyProducts';
import AddProduct from '../pages/artisan/AddProduct';
import EditProduct from '../pages/artisan/EditProduct';
import ArtisanOrders from '../pages/artisan/ArtisanOrders';
import CraftStoryEditor from '../pages/artisan/CraftStoryEditor';
import ArtisanProfileSettings from '../pages/artisan/ArtisanProfileSettings';

// Admin Portal Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import ArtisanVerification from '../pages/admin/ArtisanVerification';
import UserManagement from '../pages/admin/UserManagement';
import ProductManagement from '../pages/admin/ProductManagement';

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public & Customer Routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetails />} />
          <Route path="artisans" element={<Artisans />} />
          <Route path="artisans/:id" element={<ArtisanProfile />} />
          <Route path="stories" element={<Stories />} />
          <Route path="stories/:id" element={<StoryDetails />} />
          <Route path="about" element={<About />} />
          <Route path="explore-map" element={<ExploreMap />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />

          {/* Customer Routes (Protected) */}
          <Route path="cart" element={<Cart />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="checkout" element={<Checkout />} />
          <Route
            path="orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />
          <Route
            path="orders/:id"
            element={
              <ProtectedRoute>
                <OrderDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="dashboard"
            element={
              <ProtectedRoute>
                <CustomerDashboard />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* Artisan Portal (Protected: artisan, admin) */}
        <Route
          path="/artisan"
          element={
            <ProtectedRoute allowedRoles={['artisan', 'admin']}>
              <ArtisanLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/artisan/dashboard" replace />} />
          <Route path="dashboard" element={<ArtisanDashboard />} />
          <Route path="products" element={<MyProducts />} />
          <Route path="products/add" element={<AddProduct />} />
          <Route path="products/edit/:id" element={<EditProduct />} />
          <Route path="orders" element={<ArtisanOrders />} />
          <Route path="story" element={<CraftStoryEditor />} />
          <Route path="profile" element={<ArtisanProfileSettings />} />
        </Route>

        {/* Admin Portal (Protected: admin) */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="artisans" element={<ArtisanVerification />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="products" element={<ProductManagement />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;

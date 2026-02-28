import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

// Page Imports
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Categories from './pages/Categories';
import Suppliers from './pages/Suppliers';
import Users from './pages/Users';
import CartPage from './pages/CartPage';
import OrderPage from './pages/OrderPage';
import AdminOrders from './pages/AdminOrders';

import StockMovement from './pages/StockMovement';
import Reports from './pages/Reports';
import Profile from './pages/Profile';
import Customer from './pages/Customer';
import CustomerRegister from './pages/CustomerRegister';

// Layout Import
import SidebarLayout from './components/SidebarLayout';

// Simple Access Denied Component
const AccessDenied = () => (
    <div className="main-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div className="empty-state">
            <h1 style={{ color: 'var(--danger-color)', marginBottom: 16 }}>Access Denied</h1>
            <p>You do not have the required permissions to view this page.</p>
            <a href="/dashboard" className="btn btn-primary" style={{ marginTop: 16 }}>Go to Dashboard</a>
        </div>
    </div>
);

function App() {
    return (
        <Routes>
            {/* Auth Routes - No Sidebar */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/customer-register" element={<CustomerRegister />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
            <Route path="/access-denied" element={<AccessDenied />} />

            {/* Protected Routes with Sidebar */}
            {/* Dashboard: Accessible by Admin and Manager */}
            <Route path="/dashboard" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager']}>
                    <SidebarLayout>
                        <Dashboard />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Inventory: Accessible by everyone logged in */}
            <Route path="/products" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager', 'Storekeeper']}>
                    <SidebarLayout>
                        <Products />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Categories: Admin and Manager */}
            <Route path="/categories" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager']}>
                    <SidebarLayout>
                        <Categories />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Suppliers: All roles can manage vendors */}
            <Route path="/suppliers" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager', 'Storekeeper']}>
                    <SidebarLayout>
                        <Suppliers />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* User Management: Strictly Admin only */}
            <Route path="/users" element={
                <ProtectedRoute allowedRoles={['Admin']}>
                    <SidebarLayout>
                        <Users />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Customer Orders: Admin only */}
            <Route path="/admin-orders" element={
                <ProtectedRoute allowedRoles={['Admin']}>
                    <SidebarLayout>
                        <AdminOrders />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Stock Movement: Admin, Manager and Storekeeper */}
            <Route path="/movement" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager', 'Storekeeper']}>
                    <SidebarLayout>
                        <StockMovement />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Reports: Admin and Manager */}
            <Route path="/reports" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager']}>
                    <SidebarLayout>
                        <Reports />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Profile: All authenticated users */}
            <Route path="/profile" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager', 'Storekeeper']}>
                    <SidebarLayout>
                        <Profile />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Customer Portal: Admin and Customer only */}
            <Route path="/customer" element={
                <ProtectedRoute allowedRoles={['Admin', 'Storekeeper', 'Customer']}>
                    <SidebarLayout>
                        <Customer />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Cart & Orders */}
            <Route path="/cart" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager', 'Storekeeper', 'Customer']}>
                    <SidebarLayout>
                        <CartPage />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Order Page */}
            <Route path="/orders" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager', 'Storekeeper', 'Customer']}>
                    <SidebarLayout>
                        <OrderPage />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Default Redirect */}
            <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
    );
}

export default App;

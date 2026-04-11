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
import Checkout from './pages/Checkout';
import AdminOrders from './pages/AdminOrders';

import StockMovement from './pages/StockMovement';
import Reports from './pages/Reports';
import Profile from './pages/Profile';
import Customer from './pages/Customer';
import CustomerRegister from './pages/CustomerRegister';
import SalesBilling from './pages/SalesBilling';
import SalesReturns from './pages/SalesReturns';
import SalesStock from './pages/SalesStock';
import PurchaseManagement from './pages/PurchaseManagement';
import SalesManagement from './pages/SalesManagement';


// Layout Import
import SidebarLayout from './components/SidebarLayout';
import CustomerLayout from './components/CustomerLayout';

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
            {/* Dashboard: Accessible by Admin, Manager, and PurchaseStaff */}
            <Route path="/dashboard" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager', 'PurchaseStaff']}>
                    <SidebarLayout>
                        <Dashboard />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Inventory: Accessible by Admin, Manager, and PurchaseStaff */}
            <Route path="/products" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager', 'PurchaseStaff', 'PurchaseManager']}>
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

            {/* Suppliers: Admin, Manager, and PurchaseStaff can manage suppliers */}
            <Route path="/suppliers" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager', 'PurchaseStaff']}>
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

            {/* Stock Movement: Admin, Manager and PurchaseStaff */}
            <Route path="/movement" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager', 'PurchaseStaff', 'PurchaseManager']}>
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

            { /* Reports: Admin and Manager */ }
            <Route path="/profile" element={
                <ProtectedRoute allowedRoles={['Customer']}>
                    <CustomerLayout>
                        <Profile />
                    </CustomerLayout>
                </ProtectedRoute>
            } />

            {/* Profile: Admin/Manager/Staff - Sidebar layout */}
            <Route path="/profile-staff" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager', 'PurchaseStaff']}>
                    <SidebarLayout>
                        <Profile />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Customer Portal: Customer only (no sidebar) */}
            <Route path="/shop" element={
                <ProtectedRoute allowedRoles={['Customer']}>
                    <Customer />
                </ProtectedRoute>
            } />

            {/* Customer Portal - Standalone Page */}
            <Route path="/customer" element={
                <ProtectedRoute allowedRoles={['Admin', 'Customer']}>
                    <Customer />
                </ProtectedRoute>
           } />

            {/* Cart: Customer - Amazon style layout (has its own navbar) */}
            <Route path="/cart" element={
                <ProtectedRoute allowedRoles={['Customer']}>
                    <CartPage />
                </ProtectedRoute>
            } />

            {/* Cart: Admin/Manager - Sidebar layout */}
            <Route path="/cart-admin" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager']}>
                    <SidebarLayout>
                        <CartPage />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Customer Checkout */}
            <Route path="/checkout" element={
                <ProtectedRoute allowedRoles={['Customer']}>
                    <Checkout />
                </ProtectedRoute>
            } />

            {/* Order Page: Customer - Amazon style layout */}
            <Route path="/orders" element={
                <ProtectedRoute allowedRoles={['Customer']}>
                    <CustomerLayout>
                        <OrderPage />
                    </CustomerLayout>
                </ProtectedRoute>
            } />

            {/* Order Page: Admin/Manager - Sidebar layout */}
            <Route path="/orders-admin" element={
                <ProtectedRoute allowedRoles={['Admin', 'Manager']}>
                    <SidebarLayout>
                        <OrderPage />
                    </SidebarLayout>
                </ProtectedRoute>
           } />

            {/* Default Redirect */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Sales Staff - Sales Billing Page */}
            <Route path="/sales" element={
                <ProtectedRoute allowedRoles={['SalesStaff']}>
                    <SidebarLayout>
                        <SalesBilling />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Sales Staff - Returns Page */}
            <Route path="/sales/returns" element={
                <ProtectedRoute allowedRoles={['SalesStaff']}>
                    <SidebarLayout>
                        <SalesReturns />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Sales Staff - Stock Check Page */}
            <Route path="/sales/stock" element={
                <ProtectedRoute allowedRoles={['SalesStaff']}>
                    <SidebarLayout>
                        <SalesStock />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Purchase Staff - Purchase Management Page */}
            <Route path="/purchase" element={
                <ProtectedRoute allowedRoles={['Manager', 'PurchaseStaff']}>
                    <SidebarLayout>
                        <PurchaseManagement />
                    </SidebarLayout>
                </ProtectedRoute>
            } />

            {/* Manager - Sales Management Page */}
            <Route path="/sales-management" element={
                <ProtectedRoute allowedRoles={['Manager']}>
                    <SidebarLayout>
                        <SalesManagement />
                    </SidebarLayout>
                </ProtectedRoute>
            } />


        </Routes>
    );
}

export default App;

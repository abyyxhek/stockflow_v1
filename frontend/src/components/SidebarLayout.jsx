import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Box, Truck, Users, Activity, BarChart3, LogOut, Settings, Bell, Sun, Moon, Folder, ShoppingCart, X, PackageCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useNotifications } from '../context/NotificationContext';
import { useCart } from '../context/CartContext';
import NotificationsPanel from './NotificationsPanel';
// import CartSidebar from './CartSidebar';

const SidebarLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem('role');
  const username = localStorage.getItem('username') || 'User';
  const { isDarkMode, toggleTheme } = useTheme();
  const { unreadCount, setIsPanelOpen } = useNotifications();
  const { getCartItemCount, getCartTotal, setShowCart } = useCart();
  const [sidebarLoaded, setSidebarLoaded] = useState(false);

  useEffect(() => {
    setSidebarLoaded(true);
  }, []);

  const menuItems = [
    { path: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard', roles: ['Admin', 'Manager'] },
    { path: '/products', icon: <Box size={20} />, label: 'Products', roles: ['Admin', 'Manager', 'Storekeeper'] },
    { path: '/suppliers', icon: <Truck size={20} />, label: 'Suppliers', roles: ['Admin', 'Manager'] },
    { path: '/customer', icon: <ShoppingCart size={20} />, label: 'Customer', roles: ['Admin', 'Customer'] },
    { path: '/users', icon: <Users size={20} />, label: 'Users', roles: ['Admin'] },
    { path: '/admin-orders', icon: <PackageCheck size={20} />, label: 'Customer Orders', roles: ['Admin'] },
    { path: '/movement', icon: <Activity size={20} />, label: 'Stock Movement', roles: ['Admin', 'Manager', 'Storekeeper'] },
    { path: '/reports', icon: <BarChart3 size={20} />, label: 'Reports', roles: ['Admin', 'Manager'] },
  ];

  const getRoleColor = (role) => {
    switch (role) {
      case 'Admin': return '#ef4444';
      case 'Manager': return '#f59e0b';
      case 'Storekeeper': return '#10b981';
      case 'Customer': return '#8b5cf6';
      default: return '#64748b';
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarLoaded ? 'sidebar-loaded' : ''}`}>
        {/* Logo */}
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <Box size={28} />
            <span>StockFlow</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {menuItems.map((item, index) => (
            role && item.roles.includes(role) && (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${location.pathname === item.path ? 'active' : ''} ${sidebarLoaded ? 'nav-item-loaded' : ''}`}
                style={{
                  animationDelay: `${0.1 + index * 0.05}s`,
                  background: location.pathname === item.path
                    ? 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)'
                    : 'transparent',
                  borderRadius: 10,
                  margin: '2px 8px',
                  padding: '12px 16px',
                  boxShadow: location.pathname === item.path
                    ? '0 4px 12px rgba(79, 70, 229, 0.3)'
                    : 'none'
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            )
          ))}
        </nav>

        {/* Bottom Section */}
        <div style={{ marginTop: 'auto', padding: '16px 20px', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          {/* Theme Toggle */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 12px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: 'var(--radius-md)',
              marginBottom: 12,
              cursor: 'pointer',
              transition: 'var(--transition)'
            }}
            onClick={toggleTheme}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun size={18} style={{ color: '#fbbf24' }} /> : <Moon size={18} style={{ color: '#94a3b8' }} />}
            <span style={{ flex: 1, fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.8)' }}>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </div>

          {/* Notifications */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 12px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: 'var(--radius-md)',
              marginBottom: 12,
              cursor: 'pointer',
              transition: 'var(--transition)'
            }}
            onClick={() => setIsPanelOpen(true)}
          >
            <Bell size={18} style={{ color: 'rgba(255, 255, 255, 0.7)' }} />
            <span style={{ flex: 1, fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.8)' }}>Notifications</span>
            {unreadCount > 0 && (
              <span style={{
                background: '#ef4444',
                color: 'white',
                fontSize: '0.7rem',
                fontWeight: 600,
                padding: '2px 6px',
                borderRadius: 10,
                minWidth: '18px',
                textAlign: 'center'
              }}>
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </div>

          {/* Cart */}
          {(role === 'Customer' || role === 'Admin' || role === 'Manager') && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 16px',
                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                borderRadius: 12,
                marginBottom: 12,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(79, 70, 229, 0.4)',
                border: 'none'
              }}
              onClick={() => navigate('/cart')}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(79, 70, 229, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(79, 70, 229, 0.4)';
              }}
            >
              <div style={{ position: 'relative' }}>
                <ShoppingCart size={20} style={{ color: 'white' }} />
                {getCartItemCount() > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: -8,
                    right: -8,
                    background: '#22c55e',
                    color: 'white',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    padding: '2px 6px',
                    borderRadius: 10,
                    minWidth: '16px',
                    textAlign: 'center',
                    border: '2px solid var(--sidebar-bg)'
                  }}>
                    {getCartItemCount()}
                  </span>
                )}
              </div>
              <span style={{ flex: 1, fontSize: '0.95rem', color: 'white', fontWeight: 600 }}>My Cart</span>
              <span style={{
                color: 'rgba(255,255,255,0.8)',
                fontSize: '0.85rem',
                fontWeight: 500
              }}>
                {getCartItemCount() > 0 ? `Rs ${getCartTotal ? getCartTotal().toFixed(2) : '0.00'}` : 'View Cart'}
              </span>
            </div>
          )}

          {/* User Card */}
          <div className="user-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: getRoleColor(role),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 600,
                fontSize: '0.9rem'
              }}>
                {username.charAt(0).toUpperCase()}
              </div>
              <div style={{ flex: 1 }}>
                <div className="name">{username}</div>
                <span className="role" style={{ background: getRoleColor(role) }}>{role}</span>
              </div>
            </div>
          </div>

          {/* Settings & Logout */}
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className="btn-icon"
              style={{ flex: 1, color: 'rgba(255, 255, 255, 0.7)', padding: '10px' }}
              title="Settings"
              onClick={() => navigate('/profile')}
            >
              <Settings size={18} />
            </button>
            <button
              className="logout-btn"
              style={{ flex: 1 }}
              onClick={handleLogout}
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {children}
      </main>

      {/* Notifications Panel */}
      <NotificationsPanel />

      {/* Cart Sidebar - Replaced by CartPage */}
      {/* <CartSidebar /> */}
    </div>
  );
};

export default SidebarLayout;

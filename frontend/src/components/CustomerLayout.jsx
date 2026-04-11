import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Box, ShoppingCart, PackageCheck, User, LogOut, Menu, Search, MapPin, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const CustomerLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { getCartItemCount, setShowCart } = useCart();
  
  const cartItemCount = getCartItemCount();
  const username = localStorage.getItem('username') || 'User';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const theme = {
    primary: '#8b5cf6',
    primaryHover: '#7c3aed',
  };

  // Navigation items for customer layout
  const navItems = [
    { label: 'Shop', path: '/customer' },
    { label: "Today's Deals", path: '/customer?filter=deals' },
    { label: 'My Orders', path: '/orders' },
    { label: 'My Profile', path: '/profile' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#ffffff' }}>
      {/* Amazon-style Header */}
      <header style={{ 
        background: 'linear-gradient(to right, #1e1b4b, #4c1d95)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        {/* Top Bar */}
        <div style={{ 
          maxWidth: '100%', 
          margin: '0 auto',
          display: 'flex', 
          alignItems: 'center', 
          gap: 8,
          padding: '8px 20px'
        }}>
          {/* Logo */}
          <div 
            onClick={() => navigate('/customer')}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 2,
              cursor: 'pointer',
              padding: '8px 10px',
              marginRight: 10,
              borderRadius: 4,
              border: '1px solid transparent'
            }}
            className="amazon-logo-hover"
          >
            <span style={{ 
              fontSize: '1.4rem', 
              fontWeight: 900, 
              color: 'white',
              fontStyle: 'italic',
              lineHeight: 1
            }}>
              Stock<span style={{ color: theme.primary }}>Flow</span>
            </span>
          </div>

          {/* Location */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center',
            gap: 4,
            padding: '8px 10px',
            borderRadius: 4,
            cursor: 'pointer',
            border: '1px solid transparent'
          }} className="amazon-hover">
            <MapPin size={18} color="white" />
            <div style={{ fontSize: '0.75rem', color: '#ccc' }}>Deliver to</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'white' }}>India</div>
          </div>

          {/* Spacer (replaces search bar) */}
          <div style={{ flex: 1 }}></div>

          {/* Right Side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {/* Account & Logout */}
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {/* User Info */}
                <div style={{ 
                  padding: '8px 10px',
                  borderRadius: 4,
                  cursor: 'pointer',
                  border: '1px solid transparent',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }} className="amazon-hover">
                  <User size={18} color="white" />
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#ccc' }}>Hello,</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'white' }}>
                      {username}
                    </div>
                  </div>
                </div>
                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 4,
                    cursor: 'pointer',
                    border: '1px solid transparent',
                    background: 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    color: 'white',
                    fontSize: '0.85rem',
                    fontWeight: 500
                  }}
                  className="amazon-hover"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            ) : (
              <div 
                onClick={() => navigate('/login')}
                style={{ 
                  padding: '8px 10px',
                  borderRadius: 4,
                  cursor: 'pointer',
                  border: '1px solid transparent'
                }} className="amazon-hover">
                <div style={{ fontSize: '0.75rem', color: '#ccc' }}>Hello, sign in</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'white', display: 'flex', alignItems: 'center' }}>
                  Account & Lists
                  <ChevronDown size={14} color="white" style={{ marginLeft: 2 }} />
                </div>
              </div>
            )}

            {/* Cart */}
            <div 
              onClick={() => navigate('/cart')}
              style={{ 
                display: 'flex', 
                alignItems: 'center',
                gap: 4,
                padding: '4px 10px',
                borderRadius: 4,
                cursor: 'pointer',
                position: 'relative'
              }} className="amazon-hover">
              <ShoppingCart size={28} color="white" />
              <span style={{ 
                position: 'absolute',
                top: 2,
                left: 28,
                color: theme.primary,
                fontWeight: 700,
                fontSize: '1rem'
              }}>
                {cartItemCount > 0 ? cartItemCount : ''}
              </span>
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'white' }}>Cart</span>
            </div>
          </div>
        </div>

        {/* Navigation Bar */}
        <div style={{ 
          background: 'linear-gradient(to right, #312e81, #5b21b6)',
          padding: '8px 20px'
        }}>
          <div style={{ 
            maxWidth: '100%', 
            margin: '0 auto',
            display: 'flex', 
            alignItems: 'center', 
            gap: 20,
            overflowX: 'auto'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'white', cursor: 'pointer', fontSize: '0.9rem' }}>
              <Menu size={20} />
              <span style={{ padding: '6px 8px', borderRadius: 4, border: '1px solid transparent', color: 'white', cursor: 'pointer' }} className="amazon-hover">All</span>
            </div>
            {navItems.map((item) => (
              <span 
                key={item.path}
                onClick={() => navigate(item.path)}
                style={{ 
                  color: location.pathname === item.path ? '#fbbf24' : 'white', 
                  cursor: 'pointer', 
                  fontSize: '0.9rem', 
                  padding: '6px 8px', 
                  borderRadius: 4, 
                  border: '1px solid transparent',
                  fontWeight: location.pathname === item.path ? 600 : 400
                }} 
                className="amazon-hover"
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '100%', margin: '0 auto', padding: '20px' }}>
        {children}
      </main>
    </div>
  );
};

export default CustomerLayout;

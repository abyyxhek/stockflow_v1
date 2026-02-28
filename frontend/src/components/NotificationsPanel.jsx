import React from 'react';
import { X, AlertTriangle, Info, CheckCircle, Bell, Package } from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';
import API from '../utils/api';
import { useState, useEffect } from 'react';

const NotificationsPanel = () => {
  const { notifications, isPanelOpen, setIsPanelOpen, markAsRead, fetchNotifications } = useNotifications();
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('notifications');

  useEffect(() => {
    if (isPanelOpen) {
      fetchLowStockProducts();
    }
  }, [isPanelOpen]);

  const fetchLowStockProducts = async () => {
    try {
      const res = await API.get('/products');
      const products = res.data || [];
      const lowStock = products.filter(p => p.quantity <= (p.minStockLevel || 10));
      setLowStockProducts(lowStock);
    } catch (err) {
      console.error('Error fetching low stock products:', err);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'warning': return <AlertTriangle size={18} color="#f59e0b" />;
      case 'success': return <CheckCircle size={18} color="#22c55e" />;
      default: return <Info size={18} color="#4f46e5" />;
    }
  };

  if (!isPanelOpen) return null;

  return (
    <>
      <div 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          zIndex: 999,
        }}
        onClick={() => setIsPanelOpen(false)}
      />
      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        width: '400px',
        maxWidth: '100%',
        height: '100vh',
        background: 'var(--bg-secondary)',
        boxShadow: '-4px 0 20px rgba(0, 0, 0, 0.15)',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideInRight 0.3s ease',
      }}>
        {/* Header */}
        <div style={{
          padding: '20px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Bell size={20} />
            Notifications
          </h2>
          <button
            onClick={() => setIsPanelOpen(false)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 4,
              color: 'var(--text-secondary)',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)' }}>
          <button
            onClick={() => setActiveTab('notifications')}
            style={{
              flex: 1,
              padding: '12px',
              background: activeTab === 'notifications' ? 'var(--primary-color)' : 'transparent',
              color: activeTab === 'notifications' ? 'white' : 'var(--text-secondary)',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            Alerts ({notifications.length})
          </button>
          <button
            onClick={() => setActiveTab('lowstock')}
            style={{
              flex: 1,
              padding: '12px',
              background: activeTab === 'lowstock' ? 'var(--primary-color)' : 'transparent',
              color: activeTab === 'lowstock' ? 'white' : 'var(--text-secondary)',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            Low Stock ({lowStockProducts.length})
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: 'auto', padding: '12px' }}>
          {activeTab === 'notifications' ? (
            notifications.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-secondary)' }}>
                <Bell size={40} style={{ opacity: 0.3, marginBottom: 12 }} />
                <p>No notifications</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification._id}
                  onClick={() => markAsRead(notification._id)}
                  style={{
                    padding: '12px',
                    marginBottom: 8,
                    borderRadius: 'var(--radius-md)',
                    background: notification.read ? 'transparent' : 'rgba(79, 70, 229, 0.05)',
                    border: '1px solid var(--border-color)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    {getIcon(notification.type)}
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '0.9rem', fontWeight: 500, marginBottom: 4 }}>
                        {notification.title}
                      </p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        {notification.message}
                      </p>
                      <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                        {new Date(notification.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )
          ) : (
            lowStockProducts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-secondary)' }}>
                <Package size={40} style={{ opacity: 0.3, marginBottom: 12 }} />
                <p>All products are well stocked!</p>
              </div>
            ) : (
              lowStockProducts.map((product) => (
                <div
                  key={product._id}
                  style={{
                    padding: '12px',
                    marginBottom: 8,
                    borderRadius: 'var(--radius-md)',
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <AlertTriangle size={18} color="#dc2626" />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '0.9rem', fontWeight: 600, color: '#dc2626' }}>
                        {product.name}
                      </p>
                      <p style={{ fontSize: '0.8rem', color: '#991b1b' }}>
                        Current Stock: <strong>{product.quantity}</strong> (Min: {product.minStockLevel || 10})
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )
          )}
        </div>
      </div>
    </>
  );
};

export default NotificationsPanel;

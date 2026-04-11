import React, { createContext, useState, useEffect, useContext } from 'react';
import API from '../utils/api';

const NotificationContext = createContext();

// Retry helper function with exponential backoff
const fetchWithRetry = async (fn, retries = 3, delay = 1000) => {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (err.response?.status === 429 && i < retries - 1) {
        const waitTime = delay * Math.pow(2, i);
        console.log(`Rate limited, retrying in ${waitTime}ms...`);
        await new Promise(resolve => setTimeout(resolve, waitTime));
      } else {
        throw err;
      }
    }
  }
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      
      const res = await fetchWithRetry(() => API.get('/alerts'));
      setNotifications(res.data.alerts || []);
      setUnreadCount(res.data.alerts?.filter(n => !n.read).length || 0);
    } catch (err) {
      console.error('Error fetching notifications:', err);
    }
  };

  const checkLowStockAlerts = async () => {
    try {
      const res = await fetchWithRetry(() => API.get('/alerts/low-stock'));
      if (res.data.count > 0) {
        setUnreadCount(prev => prev + res.data.count);
      }
    } catch (err) {
      console.error('Error checking low stock:', err);
    }
  };

  const markAsRead = async (id) => {
    try {
      await fetchWithRetry(() => API.put(`/alerts/${id}/read`), 3, 500);
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, read: true } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (err) {
      console.error('Error marking notification as read:', err);
    }
  };

  return (
    <NotificationContext.Provider value={{ 
      notifications, 
      unreadCount, 
      isPanelOpen, 
      setIsPanelOpen, 
      fetchNotifications,
      checkLowStockAlerts,
      markAsRead 
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);

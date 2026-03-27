import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';

// Toast Types
export const TOAST_TYPES = {
  INFO: 'info',
  SUCCESS: 'success',
  ERROR: 'error',
};

// Toast Context
const PurchaseToastContext = createContext(null);

// Custom Hook for using toast
export const usePurchaseToast = () => {
  const context = useContext(PurchaseToastContext);
  if (!context) {
    throw new Error('usePurchaseToast must be used within a PurchaseToastProvider');
  }
  return context;
};

// Toast Provider Component
export const PurchaseToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const toastIdRef = useRef(0);

  // Add a new toast
  const addToast = useCallback((type, message, duration = 4000) => {
    const id = ++toastIdRef.current;
    
    setToasts(prev => [...prev, { id, type, message, duration }]);

    // Auto-dismiss after duration
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }

    return id;
  }, []);

  // Remove a toast by id
  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  // Convenience methods for specific toast types
  const showPurchaseOrderCreated = useCallback((message = 'Purchase Order Generated') => {
    return addToast(TOAST_TYPES.INFO, message);
  }, [addToast]);

  const showOrderReceived = useCallback((message = 'Inventory updated: PO Received') => {
    return addToast(TOAST_TYPES.SUCCESS, message);
  }, [addToast]);

  const showError = useCallback((message = 'Action Failed: Unable to process the purchase order') => {
    return addToast(TOAST_TYPES.ERROR, message);
  }, [addToast]);

  const value = {
    toasts,
    addToast,
    removeToast,
    showPurchaseOrderCreated,
    showOrderReceived,
    showError,
    TOAST_TYPES,
  };

  return (
    <PurchaseToastContext.Provider value={value}>
      {children}
    </PurchaseToastContext.Provider>
  );
};

export default PurchaseToastContext;
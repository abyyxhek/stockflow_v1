import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  X, 
  Loader2 
} from 'lucide-react';
import { usePurchaseToast, TOAST_TYPES } from '../context/PurchaseToastContext';
import './ToastNotifications.css';

// Individual Toast Component
const Toast = ({ toast, onRemove }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    // Trigger enter animation
    const enterTimer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(enterTimer);
  }, []);

  const handleRemove = () => {
    setIsLeaving(true);
    setTimeout(() => {
      onRemove(toast.id);
    }, 300); // Wait for exit animation
  };

  const getIcon = () => {
    switch (toast.type) {
      case TOAST_TYPES.SUCCESS:
        return <CheckCircle className="toast-icon toast-icon-success" size={20} />;
      case TOAST_TYPES.ERROR:
        return <AlertTriangle className="toast-icon toast-icon-error" size={20} />;
      case TOAST_TYPES.INFO:
      default:
        return <FileText className="toast-icon toast-icon-info" size={20} />;
    }
  };

  const getTypeClass = () => {
    switch (toast.type) {
      case TOAST_TYPES.SUCCESS:
        return 'toast-success';
      case TOAST_TYPES.ERROR:
        return 'toast-error';
      case TOAST_TYPES.INFO:
      default:
        return 'toast-info';
    }
  };

  return (
    <div 
      className={`toast ${getTypeClass()} ${isVisible ? 'toast-enter' : ''} ${isLeaving ? 'toast-exit' : ''}`}
      role="alert"
      aria-live="polite"
    >
      <div className="toast-icon-wrapper">
        {getIcon()}
      </div>
      <div className="toast-content">
        <p className="toast-message">{toast.message}</p>
      </div>
      <button 
        className="toast-close" 
        onClick={handleRemove}
        aria-label="Close notification"
      >
        <X size={16} />
      </button>
      {/* Progress bar for auto-dismiss */}
      <div 
        className="toast-progress" 
        style={{ animationDuration: `${toast.duration}ms` }}
      />
    </div>
  );
};

// Toast Container Component
const ToastContainer = () => {
  const { toasts, removeToast } = usePurchaseToast();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-label="Notifications">
      <div className="toast-stack">
        {toasts.map(toast => (
          <Toast 
            key={toast.id} 
            toast={toast} 
            onRemove={removeToast} 
          />
        ))}
      </div>
    </div>
  );
};

export default ToastContainer;
export { Toast, ToastContainer };
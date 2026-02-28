import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, ArrowRight, AlertCircle, CheckCircle, Mail, Package, TrendingUp, Users, ShoppingCart } from 'lucide-react';
import API from '../utils/api';

const ForgotPassword = () => {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [resetLink, setResetLink] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await API.post('/auth/forgot-password', { username });
      setSuccess(true);
      // If reset link is returned (for testing), display it
      if (res.data.resetLink) {
        setResetLink(res.data.resetLink);
      }
    } catch (err) {
      setError(err.response?.data?.msg || 'Error sending reset email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      {/* Animated Background Elements */}
      <div className="auth-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
        <div className="shape shape-5"></div>
      </div>

      {/* Floating Icons */}
      <div className="floating-icons">
        <div className="floating-icon icon-1"><Package size={24} /></div>
        <div className="floating-icon icon-2"><TrendingUp size={24} /></div>
        <div className="floating-icon icon-3"><Users size={24} /></div>
        <div className="floating-icon icon-4"><ShoppingCart size={24} /></div>
      </div>

      <div className={`auth-card ${isLoaded ? 'auth-card-loaded' : ''}`}>
        {/* Left Side - Branding */}
        <div className="auth-left">
          <div className={`logo-container ${isLoaded ? 'logo-loaded' : ''}`}>
            <div className="logo-icon">
              <Box size={40} />
            </div>
          </div>
          <h1 className={`brand-title ${isLoaded ? 'title-loaded' : ''}`}>StockFlow</h1>
          <p className={`brand-tagline ${isLoaded ? 'tagline-loaded' : ''}`}>Enterprise Inventory Management System</p>
          
          <div className={`brand-features ${isLoaded ? 'features-loaded' : ''}`}>
            <div className="feature-item">
              <span className="feature-dot"></span>
              <span>Real-time Tracking</span>
            </div>
            <div className="feature-item">
              <span className="feature-dot"></span>
              <span>Smart Analytics</span>
            </div>
            <div className="feature-item">
              <span className="feature-dot"></span>
              <span>Seamless Integration</span>
            </div>
          </div>
        </div>

        {/* Right Side - Forgot Password Form */}
        <div className="auth-right">
          <div className={`form-header ${isLoaded ? 'header-loaded' : ''}`}>
            <h2>Reset Password</h2>
            <p className="subtitle">Enter your username to receive a password reset link</p>
          </div>

          {error && (
            <div className="alert alert-error fade-in slide-in-left">
              <AlertCircle size={18} style={{ marginRight: 8, flexShrink: 0 }} />
              {error}
            </div>
          )}

          {success && (
            <div className="alert alert-success fade-in slide-in-left">
              <CheckCircle size={18} style={{ marginRight: 8, flexShrink: 0 }} />
              Password reset link sent! Check your email.
            </div>
          )}

          {success && resetLink && (
            <div className="reset-link-box fade-in">
              <p style={{ marginBottom: '10px', color: '#666' }}>
                <strong>Reset Link (for testing):</strong>
              </p>
              <a 
                href={resetLink} 
                style={{ 
                  color: '#667eea', 
                  wordBreak: 'break-all',
                  fontSize: '14px'
                }}
              >
                {resetLink}
              </a>
            </div>
          )}

          {!success && (
            <form onSubmit={handleSubmit} className={`login-form ${isLoaded ? 'form-loaded' : ''}`}>
              <div className="form-group animated-input">
                <label htmlFor="username">Username</label>
                <div className="input-wrapper">
                  <input
                    id="username"
                    type="text"
                    className="form-control"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    autoComplete="username"
                  />
                  <div className="input-highlight"></div>
                  <div className="input-icon">
                    <Mail size={18} />
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                className={`btn-primary ${loading ? 'btn-loading' : ''}`}
                disabled={loading}
              >
                {loading ? (
                  <span className="btn-content">
                    <div className="btn-spinner"></div>
                    Sending...
                  </span>
                ) : (
                  <span className="btn-content">
                    Send Reset Link
                    <ArrowRight size={18} className="btn-arrow" />
                  </span>
                )}
                <div className="btn-glow"></div>
              </button>
            </form>
          )}

          {success && (
            <div className={`auth-link ${isLoaded ? 'link-loaded' : ''}`}>
              <a href="/login" className="animated-link">Back to Login</a>
            </div>
          )}

          {!success && (
            <div className={`auth-link ${isLoaded ? 'link-loaded' : ''}`}>
              Remember your password? <a href="/login" className="animated-link">Sign In</a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;

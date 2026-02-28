import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, ArrowRight, AlertCircle, CheckCircle, Eye, EyeOff, Lock, Package, TrendingUp, Users, ShoppingCart } from 'lucide-react';
import API from '../utils/api';

const ResetPassword = () => {
  const { token } = useParams();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isValidToken, setIsValidToken] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Validate token format on mount
    if (!token || token.length < 10) {
      setIsValidToken(false);
      setError('Invalid reset token');
    }
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const res = await API.post('/auth/reset-password', { token, password });
      setSuccess(true);
      
      // Redirect to login after 3 seconds
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.msg || 'Error resetting password. Please try again.');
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

        {/* Right Side - Reset Password Form */}
        <div className="auth-right">
          <div className={`form-header ${isLoaded ? 'header-loaded' : ''}`}>
            <h2>New Password</h2>
            <p className="subtitle">Enter your new password below</p>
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
              Password reset successfully! Redirecting to login...
            </div>
          )}

          {!isValidToken && (
            <div className="alert alert-error fade-in slide-in-left">
              <AlertCircle size={18} style={{ marginRight: 8, flexShrink: 0 }} />
              Invalid or expired reset token. Please request a new password reset.
            </div>
          )}

          {isValidToken && !success && (
            <form onSubmit={handleSubmit} className={`login-form ${isLoaded ? 'form-loaded' : ''}`}>
              <div className="form-group animated-input">
                <label htmlFor="password">New Password</label>
                <div className="input-wrapper">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    className="form-control"
                    placeholder="Enter new password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="new-password"
                    style={{ paddingRight: 48 }}
                  />
                  <div className="input-highlight"></div>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="password-toggle"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="form-group animated-input" style={{ animationDelay: '0.1s' }}>
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="input-wrapper">
                  <input
                    id="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    className="form-control"
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    autoComplete="new-password"
                    style={{ paddingRight: 48 }}
                  />
                  <div className="input-highlight"></div>
                  <div className="input-icon">
                    <Lock size={18} />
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
                    Resetting...
                  </span>
                ) : (
                  <span className="btn-content">
                    Reset Password
                    <ArrowRight size={18} className="btn-arrow" />
                  </span>
                )}
                <div className="btn-glow"></div>
              </button>
            </form>
          )}

          {success && (
            <div className={`auth-link ${isLoaded ? 'link-loaded' : ''}`}>
              <a href="/login" className="animated-link">Redirecting to Login...</a>
            </div>
          )}

          {!success && (
            <div className={`auth-link ${isLoaded ? 'link-loaded' : ''}`}>
              <a href="/forgot-password" className="animated-link">Request new reset link</a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;

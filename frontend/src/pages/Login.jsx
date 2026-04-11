import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, ArrowRight, Eye, EyeOff, AlertCircle, Package, TrendingUp, Users, ShoppingCart } from 'lucide-react';
import Particles from '@tsparticles/react';
import { particlesConfig } from './particlesConfig';
import API from '../utils/api';

const Login = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await API.post('/auth/login', credentials);
      console.log('Token stored:', res.data.token);
      console.log('Role stored:', res.data.user.role);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.user.role);
      localStorage.setItem('username', res.data.user.username);
      localStorage.setItem('userId', res.data.user._id || res.data.user.id);
      
      console.log('localStorage token:', localStorage.getItem('token'));
      
      // Use window.location.href for redirect
      if (res.data.user.role === 'Admin') {
        window.location.href = '/dashboard';
      } else if (res.data.user.role === 'Customer') {
        window.location.href = '/shop';
      } else if (res.data.user.role === 'SalesStaff') {
        window.location.href = '/sales';
      } else if (res.data.user.role === 'PurchaseStaff') {
        window.location.href = '/purchase';
      } else if (res.data.user.role === 'Manager') {
        window.location.href = '/dashboard';
      } else {
        window.location.href = '/products';
      }
    } catch (err) {
      setError(err.response?.data?.msg || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      {/* Particles Background */}
      <div className="particles-container">
        <Particles
          id="tsparticles"
          options={particlesConfig}
          className="particles"
        />
      </div>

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

        {/* Right Side - Login Form */}
        <div className="auth-right">
          <div className={`form-header ${isLoaded ? 'header-loaded' : ''}`}>
            <h2>Welcome Back</h2>
            <p className="subtitle">Sign in to continue to your dashboard</p>
          </div>

          {error && (
            <div className="alert alert-error fade-in slide-in-left">
              <AlertCircle size={18} style={{ marginRight: 8, flexShrink: 0 }} />
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className={`login-form ${isLoaded ? 'form-loaded' : ''}`}>
            <div className="form-group animated-input">
              <label htmlFor="username">Username</label>
              <div className="input-wrapper">
                <input
                  id="username"
                  type="text"
                  className="form-control"
                  placeholder="Enter your username"
                  value={credentials.username}
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                  required
                  autoComplete="username"
                />
                <div className="input-highlight"></div>
              </div>
            </div>

            <div className="form-group animated-input" style={{ animationDelay: '0.1s' }}>
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="Enter your password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  required
                  autoComplete="current-password"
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

            <button 
              type="submit" 
              className={`btn-primary ${loading ? 'btn-loading' : ''}`}
              disabled={loading}
            >
              {loading ? (
                <span className="btn-content">
                  <div className="btn-spinner"></div>
                  Signing in...
                </span>
              ) : (
                <span className="btn-content">
                  Sign In
                  <ArrowRight size={18} className="btn-arrow" />
                </span>
              )}
              <div className="btn-glow"></div>
            </button>
          </form>

            <div className={`auth-link ${isLoaded ? 'link-loaded' : ''}`}>
              <a href="/forgot-password" className="animated-link" style={{ marginRight: '8px' }}>Forgot Password?</a>
              <span style={{ color: 'var(--text-secondary)' }}>|</span>
              <a href="/register" className="animated-link" style={{ marginLeft: '8px' }}>Create one</a>
            </div>
            
            {/* Customer Registration Link */}
            <div style={{ textAlign: 'center', marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border-color)' }}>
              <p style={{ margin: '0 0 8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Want to shop with us?</p>
              <a href="/customer-register" className="animated-link" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Create Customer Account</a>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, UserPlus, AlertCircle, CheckCircle, Package, TrendingUp, Users, ShoppingCart } from 'lucide-react';
import Particles from '@tsparticles/react';
import { particlesConfig } from './particlesConfig';
import API from '../utils/api';

const Register = () => {
  const [data, setData] = useState({ username: '', password: '', confirmPassword: '', role: 'SalesStaff' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (data.password !== data.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (data.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      await API.post('/auth/register', { username: data.username, password: data.password, role: data.role });
      setSuccess('Account created successfully! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.msg || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { value: 'SalesStaff', label: 'Sales Staff', desc: 'Handle billing, returns, and sales transactions' },
    { value: 'PurchaseStaff', label: 'Purchase Staff', desc: 'Manage supplier orders and purchases' },
  ];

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
          <h1 className={`brand-title ${isLoaded ? 'title-loaded' : ''}`}>Join StockFlow</h1>
          <p className={`brand-tagline ${isLoaded ? 'tagline-loaded' : ''}`}>Create your account to start managing inventory</p>
          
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

        {/* Right Side - Register Form */}
        <div className="auth-right">
          <div className={`form-header ${isLoaded ? 'header-loaded' : ''}`}>
            <h2>Create Account</h2>
            <p className="subtitle">Fill in the details below to get started</p>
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
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className={`login-form ${isLoaded ? 'form-loaded' : ''}`}>
            <div className="form-group animated-input">
              <label htmlFor="username">Username</label>
              <div className="input-wrapper">
                <input
                  id="username"
                  type="text"
                  className="form-control"
                  placeholder="Choose a username"
                  value={data.username}
                  onChange={(e) => setData({ ...data, username: e.target.value })}
                  required
                />
                <div className="input-highlight"></div>
              </div>
            </div>

            <div className="form-group animated-input" style={{ animationDelay: '0.1s' }}>
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <input
                  id="password"
                  type="password"
                  className="form-control"
                  placeholder="Create a password"
                  value={data.password}
                  onChange={(e) => setData({ ...data, password: e.target.value })}
                  required
                />
                <div className="input-highlight"></div>
              </div>
            </div>

            <div className="form-group animated-input" style={{ animationDelay: '0.2s' }}>
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-wrapper">
                <input
                  id="confirmPassword"
                  type="password"
                  className="form-control"
                  placeholder="Confirm your password"
                  value={data.confirmPassword}
                  onChange={(e) => setData({ ...data, confirmPassword: e.target.value })}
                  required
                />
                <div className="input-highlight"></div>
              </div>
            </div>

            <div className="form-group animated-input" style={{ animationDelay: '0.3s' }}>
              <label>Select Role</label>
              <div className="role-options">
                {roles.map((role, index) => (
                  <label
                    key={role.value}
                    className={`role-option ${data.role === role.value ? 'role-selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={role.value}
                      checked={data.role === role.value}
                      onChange={(e) => setData({ ...data, role: e.target.value })}
                    />
                    <div className="role-content">
                      <div className="role-label">{role.label}</div>
                      <div className="role-desc">{role.desc}</div>
                    </div>
                    <div className="role-check"></div>
                  </label>
                ))}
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
                  Creating account...
                </span>
              ) : (
                <span className="btn-content">
                  <UserPlus size={18} />
                  Create Account
                </span>
              )}
              <div className="btn-glow"></div>
            </button>
          </form>

          <div className={`auth-link ${isLoaded ? 'link-loaded' : ''}`}>
            Already have an account? <a href="/login" className="animated-link">Sign in</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

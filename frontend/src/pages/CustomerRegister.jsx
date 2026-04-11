import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Box, ArrowRight, Eye, EyeOff, AlertCircle, CheckCircle, Package, TrendingUp, Users, ShoppingCart, UserPlus } from 'lucide-react';
import Particles from '@tsparticles/react';
import { particlesConfig } from './particlesConfig';
import API from '../utils/api';

const CustomerRegister = () => {
  const [data, setData] = useState({ 
    username: '', 
    password: '', 
    confirmPassword: '',
    phone: '' 
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

    // Validation
    if (data.password !== data.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (data.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (!data.phone || data.phone.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }

    setLoading(true);

    try {
      console.log('Attempting registration with:', { username: data.username, phone: data.phone });
      const res = await API.post('/auth/register-customer', {
        username: data.username,
        password: data.password,
        phone: data.phone
      });
      console.log('Registration response:', res.data);
      setSuccess(res.data.msg || 'Account created successfully! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      console.error('Registration error:', err);
      setError(err.response?.data?.msg || 'Registration failed. Please try again.');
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
              <UserPlus size={40} />
            </div>
          </div>
          <h1 className={`brand-title ${isLoaded ? 'title-loaded' : ''}`}>Join StockFlow</h1>
          <p className={`brand-tagline ${isLoaded ? 'tagline-loaded' : ''}`}>Create Your Customer Account</p>
          
          <div className={`brand-features ${isLoaded ? 'features-loaded' : ''}`}>
            <div className="feature-item">
              <span className="feature-dot"></span>
              <span>Easy Registration</span>
            </div>
            <div className="feature-item">
              <span className="feature-dot"></span>
              <span>Shop Online</span>
            </div>
            <div className="feature-item">
              <span className="feature-dot"></span>
              <span>Track Orders</span>
            </div>
          </div>
        </div>

        {/* Right Side - Registration Form */}
        <div className="auth-right">
          <div className={`form-header ${isLoaded ? 'header-loaded' : ''}`}>
            <h2>Create Account</h2>
            <p className="subtitle">Sign up to start shopping with us</p>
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
            {/* Username */}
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
                  autoComplete="username"
                />
                <div className="input-highlight"></div>
              </div>
            </div>

            {/* Phone */}
            <div className="form-group animated-input" style={{ animationDelay: '0.1s' }}>
              <label htmlFor="phone">Phone Number</label>
              <div className="input-wrapper">
                <input
                  id="phone"
                  type="tel"
                  className="form-control"
                  placeholder="Enter phone number (10+ digits)"
                  value={data.phone}
                  onChange={(e) => setData({ ...data, phone: e.target.value.replace(/\D/g, '') })}
                  required
                  maxLength={15}
                  autoComplete="tel"
                />
                <div className="input-highlight"></div>
              </div>
            </div>

            {/* Password */}
            <div className="form-group animated-input" style={{ animationDelay: '0.2s' }}>
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="Create a password"
                  value={data.password}
                  onChange={(e) => setData({ ...data, password: e.target.value })}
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

            {/* Confirm Password */}
            <div className="form-group animated-input" style={{ animationDelay: '0.3s' }}>
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-wrapper">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="Confirm your password"
                  value={data.confirmPassword}
                  onChange={(e) => setData({ ...data, confirmPassword: e.target.value })}
                  required
                  autoComplete="new-password"
                  style={{ paddingRight: 48 }}
                />
                <div className="input-highlight"></div>
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="password-toggle"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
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
                  Creating Account...
                </span>
              ) : (
                <span className="btn-content">
                  Create Account
                  <ArrowRight size={18} className="btn-arrow" />
                </span>
              )}
              <div className="btn-glow"></div>
            </button>
          </form>

          <div className={`auth-link ${isLoaded ? 'link-loaded' : ''}`}>
            <span style={{ color: 'var(--text-secondary)' }}>Already have an account? </span>
            <Link to="/login" className="animated-link">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerRegister;

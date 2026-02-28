import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, AlertCircle, CheckCircle, Phone, User, Lock, Eye, EyeOff, Package, TrendingUp, Users, ShoppingCart, Box } from 'lucide-react';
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

      <div className={`auth-card ${isLoaded ? 'auth-card-loaded' : ''}`} style={{ maxWidth: 550, width: '100%', padding: '32px' }}>
        {/* Header */}
        <div className={`form-header ${isLoaded ? 'header-loaded' : ''}`} style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ 
            width: 72, 
            height: 72, 
            borderRadius: '20px', 
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
            backgroundSize: '200% 200%',
            animation: 'gradientAnimation 3s ease infinite',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            boxShadow: '0 8px 32px rgba(99, 102, 241, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
          }}>
            <UserPlus size={32} color="white" />
          </div>
          <h2 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700, background: 'linear-gradient(135deg, var(--text-primary) 0%, var(--primary-color) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Create Customer Account</h2>
          <p style={{ margin: '8px 0 0', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Sign up to start shopping</p>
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
          <div className="form-group animated-input" style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, fontSize: '0.9rem', color: 'var(--text-primary)' }}>Username *</label>
            <div className="input-wrapper">
              <User size={18} style={{ 
                position: 'absolute', 
                left: 12, 
                top: '50%', 
                transform: 'translateY(-50%)', 
                color: 'var(--text-secondary)',
                zIndex: 1
              }} />
              <input
                type="text"
                className="form-control"
                placeholder="Choose a username"
                value={data.username}
                onChange={(e) => setData({ ...data, username: e.target.value })}
                required
                style={{ paddingLeft: 40 }}
              />
              <div className="input-highlight"></div>
            </div>
          </div>

          {/* Phone */}
          <div className="form-group animated-input" style={{ marginBottom: 20, animationDelay: '0.1s' }}>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, fontSize: '0.9rem', color: 'var(--text-primary)' }}>Phone Number *</label>
            <div className="input-wrapper">
              <Phone size={18} style={{ 
                position: 'absolute', 
                left: 12, 
                top: '50%', 
                transform: 'translateY(-50%)', 
                color: 'var(--text-secondary)',
                zIndex: 1
              }} />
              <input
                type="tel"
                className="form-control"
                placeholder="Enter phone number (e.g., 9876543210)"
                value={data.phone}
                onChange={(e) => setData({ ...data, phone: e.target.value.replace(/\D/g, '') })}
                required
                maxLength={15}
                style={{ paddingLeft: 40 }}
              />
              <div className="input-highlight"></div>
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 4, display: 'block' }}>
              Phone number must be unique (10+ digits)
            </span>
          </div>

          {/* Password */}
          <div className="form-group animated-input" style={{ marginBottom: 20, animationDelay: '0.2s' }}>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, fontSize: '0.9rem', color: 'var(--text-primary)' }}>Password *</label>
            <div className="input-wrapper">
              <Lock size={18} style={{ 
                position: 'absolute', 
                left: 12, 
                top: '50%', 
                transform: 'translateY(-50%)', 
                color: 'var(--text-secondary)',
                zIndex: 1
              }} />
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control"
                placeholder="Create a password"
                value={data.password}
                onChange={(e) => setData({ ...data, password: e.target.value })}
                required
                style={{ paddingLeft: 40, paddingRight: 40 }}
              />
              <div className="input-highlight"></div>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="password-toggle"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="form-group animated-input" style={{ marginBottom: 24, animationDelay: '0.3s' }}>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, fontSize: '0.9rem', color: 'var(--text-primary)' }}>Confirm Password *</label>
            <div className="input-wrapper">
              <Lock size={18} style={{ 
                position: 'absolute', 
                left: 12, 
                top: '50%', 
                transform: 'translateY(-50%)', 
                color: 'var(--text-secondary)',
                zIndex: 1
              }} />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                className="form-control"
                placeholder="Confirm your password"
                value={data.confirmPassword}
                onChange={(e) => setData({ ...data, confirmPassword: e.target.value })}
                required
                style={{ paddingLeft: 40, paddingRight: 40 }}
              />
              <div className="input-highlight"></div>
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="password-toggle"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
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
                <UserPlus size={18} />
                Create Account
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
  );
};

export default CustomerRegister;

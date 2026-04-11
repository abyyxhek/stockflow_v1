import React, { useState } from 'react';
import { User, Mail, Shield, Save, Phone, MapPin, Building, Calendar } from 'lucide-react';
import API from '../utils/api';

const Profile = () => {
  const [isLoaded, setIsLoaded] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState(null);
  
  const [profile, setProfile] = useState({
    username: localStorage.getItem('username') || 'User',
    email: localStorage.getItem('email') || 'user@stockflow.com',
    phone: localStorage.getItem('phone') || '',
    role: localStorage.getItem('role') || 'Admin',
    address: {
      street: localStorage.getItem('addressStreet') || '',
      city: localStorage.getItem('addressCity') || '',
      state: localStorage.getItem('addressState') || '',
      zipCode: localStorage.getItem('addressZip') || '',
      country: localStorage.getItem('addressCountry') || 'India'
    }
  });

  const getRoleColor = (role) => {
    switch (role) {
      case 'Admin': return '#ef4444';
      case 'Manager': return '#f59e0b';
      case 'Storekeeper': return '#10b981';
      case 'Customer': return '#3b82f6';
      default: return '#64748b';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('address.')) {
      const addressField = name.split('.')[1];
      setProfile({
        ...profile,
        address: {
          ...profile.address,
          [addressField]: value
        }
      });
    } else {
      setProfile({ ...profile, [name]: value });
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setMessage(null);
    
    try {
      // Call the API to update profile
      const token = localStorage.getItem('token');
      const response = await API.put('/auth/profile', {
        username: profile.username,
        phone: profile.phone,
        address: profile.address
      }, {
        headers: {
          'x-auth-token': token
        }
      });
      
      // Update localStorage with new values
      localStorage.setItem('username', profile.username);
      localStorage.setItem('phone', profile.phone);
      localStorage.setItem('addressStreet', profile.address.street);
      localStorage.setItem('addressCity', profile.address.city);
      localStorage.setItem('addressState', profile.address.state);
      localStorage.setItem('addressZip', profile.address.zipCode);
      localStorage.setItem('addressCountry', profile.address.country);
      
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      // Fallback to localStorage if API fails
      localStorage.setItem('username', profile.username);
      localStorage.setItem('phone', profile.phone);
      localStorage.setItem('addressStreet', profile.address.street);
      localStorage.setItem('addressCity', profile.address.city);
      localStorage.setItem('addressState', profile.address.state);
      localStorage.setItem('addressZip', profile.address.zipCode);
      localStorage.setItem('addressCountry', profile.address.country);
      setMessage({ type: 'success', text: 'Profile updated (saved locally)!' });
      setIsEditing(false);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="main-content" style={{ 
      maxWidth: 900, 
      margin: '0 auto',
      padding: 20,
      background: '#ffffff',
      borderRadius: 12,
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <div className={`page-header ${isLoaded ? 'page-header-loaded' : ''}`}>
        <h1>My Profile</h1>
        <p>Manage your account settings and personal information</p>
      </div>

      {message && (
        <div style={{
          padding: '12px 16px',
          borderRadius: 8,
          marginBottom: 20,
          background: message.type === 'success' ? '#dcfce7' : '#fee2e2',
          color: message.type === 'success' ? '#166534' : '#991b1b'
        }}>
          {message.text}
        </div>
      )}

      <div style={{ 
        maxWidth: 900, 
        margin: '0 auto 20px',
        padding: 20,
        background: '#ffffff',
        borderRadius: 12,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <div className="card-body">
          {/* Profile Avatar and Basic Info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32, paddingBottom: 24, borderBottom: '1px solid var(--border-color)' }}>
            <div style={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              background: getRoleColor(profile.role),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '2.5rem',
              fontWeight: 700,
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}>
              {profile.username.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: 8 }}>{profile.username}</h2>
              <span className="badge" style={{ background: getRoleColor(profile.role), color: 'white', marginTop: 4, padding: '6px 12px', borderRadius: 20, fontSize: '0.85rem' }}>
                {profile.role}
              </span>
            </div>
          </div>

          {/* Profile Fields */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
              <User size={20} /> Personal Information
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontWeight: 500, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <User size={16} /> Username
                </label>
                <input
                  type="text"
                  name="username"
                  className="form-control"
                  value={profile.username}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontWeight: 500, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <Mail size={16} /> Email
                </label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={profile.email}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontWeight: 500, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <Phone size={16} /> Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  value={profile.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter phone number"
                />
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontWeight: 500, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <Shield size={16} /> Role
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={profile.role}
                  disabled
                  style={{ opacity: 0.7, background: 'var(--bg-primary)' }}
                />
              </div>
            </div>

            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 8, marginTop: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <MapPin size={20} /> Address Information
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontWeight: 500, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <Building size={16} /> Street Address
                </label>
                <input
                  type="text"
                  name="address.street"
                  className="form-control"
                  value={profile.address.street}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter street address"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                <div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontWeight: 500, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    City
                  </label>
                  <input
                    type="text"
                    name="address.city"
                    className="form-control"
                    value={profile.address.city}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="City"
                  />
                </div>

                <div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontWeight: 500, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    State
                  </label>
                  <input
                    type="text"
                    name="address.state"
                    className="form-control"
                    value={profile.address.state}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="State"
                  />
                </div>

                <div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontWeight: 500, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    ZIP Code
                  </label>
                  <input
                    type="text"
                    name="address.zipCode"
                    className="form-control"
                    value={profile.address.zipCode}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="ZIP Code"
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontWeight: 500, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Country
                </label>
                <input
                  type="text"
                  name="address.country"
                  className="form-control"
                  value={profile.address.country}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Country"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
              {isEditing ? (
                <>
                  <button 
                    className="btn btn-primary" 
                    onClick={handleSave}
                    disabled={isSaving}
                    style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                  >
                    <Save size={18} /> {isSaving ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button 
                    className="btn btn-secondary" 
                    onClick={() => setIsEditing(false)}
                    disabled={isSaving}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button 
                  className="btn btn-primary" 
                  onClick={() => setIsEditing(true)}
                  style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                >
                  <User size={18} /> Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Account Summary Card */}
      <div style={{ 
        maxWidth: 900, 
        margin: '0 auto',
        padding: 20,
        background: '#ffffff',
        borderRadius: 12,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <div className="card-body">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 16 }}>Account Summary</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div style={{ padding: 16, background: 'var(--bg-primary)', borderRadius: 12 }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 4 }}>Account Status</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--success-color)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success-color)' }}></div>
                Active
              </div>
            </div>
            <div style={{ padding: 16, background: 'var(--bg-primary)', borderRadius: 12 }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 4 }}>Member Since</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

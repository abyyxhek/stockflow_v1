import React, { useEffect, useState } from 'react';
import { Plus, Search, Edit2, Trash2, Users as UsersIcon, Shield, X, User, Mail, Calendar } from 'lucide-react';
import API from '../utils/api';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [newUser, setNewUser] = useState({ username: '', password: '', role: 'SalesStaff' });
  const [modalLoading, setModalLoading] = useState(false);

  useEffect(() => { fetchData(); }, []);
  useEffect(() => { if (!loading) setTimeout(() => setIsLoaded(true), 100); }, [loading]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await API.get('/users');
      setUsers(res.data);
    } catch (err) { console.error("Error loading data", err); }
    finally { setLoading(false); }
  };

  const filteredUsers = users.filter(u => u.username?.toLowerCase().includes(searchTerm.toLowerCase()));

  const getRoleBadge = (role) => {
    const colors = { 
      Admin: 'danger', 
      Manager: 'warning', 
      SalesStaff: 'info',
      PurchaseStaff: 'primary',
      Customer: 'secondary'
    };
    return <span className={`badge badge-${colors[role] || 'primary'}`}>{role}</span>;
  };

  const getRoleGradient = (role) => {
    const gradients = { 
      Admin: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', 
      Manager: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', 
      SalesStaff: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
      PurchaseStaff: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      Customer: 'linear-gradient(135deg, #64748b 0%, #475569 100%)'
    };
    return gradients[role] || gradients.Customer;
  };

  const handleDelete = async (userId, username) => {
    if (window.confirm(`Are you sure you want to delete user "${username}"? This action cannot be undone.`)) {
      try {
        await API.delete(`/users/${userId}`);
        fetchData();
      } catch (err) {
        console.error("Error deleting user", err);
        alert(err.response?.data?.msg || 'Failed to delete user');
      }
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setModalLoading(true);
    try {
      await API.post('/users', newUser);
      setShowModal(false);
      setNewUser({ username: '', password: '', role: 'SalesStaff' });
      fetchData();
      alert('User created successfully!');
    } catch (err) {
      console.error("Error creating user", err);
      alert(err.response?.data?.msg || 'Failed to create user');
    } finally {
      setModalLoading(false);
    }
  };

  if (loading) return <div className="main-content"><div className="loading-container"><div className="spinner"></div></div></div>;

  return (
    <div className="main-content">
      <div className={`page-header ${isLoaded ? 'page-header-loaded' : ''}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
        <div><h1>Users</h1><p>Manage system users and permissions</p></div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={18} />Add User</button>
      </div>

      <div className={`card ${isLoaded ? 'card-loaded' : ''}`} style={{ marginBottom: 24, animationDelay: '0.1s' }}>
        <div className="card-body" style={{ padding: '16px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Search size={20} style={{ color: 'var(--text-secondary)' }} />
            <input type="text" className="form-control" placeholder="Search users..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ flex: 1, border: 'none', padding: '8px 0', background: 'transparent' }} />
          </div>
        </div>
      </div>

      {/* Users Grid */}
      <div className="users-grid">
        {filteredUsers.length === 0 ? (
          <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
            <UsersIcon size={48} />
            <h4>No users found</h4>
            <p>Add your first user to get started</p>
          </div>
        ) : (
          filteredUsers.map((user, index) => (
            <div 
              key={user._id} 
              className={`user-card ${isLoaded ? 'user-card-loaded' : ''}`}
              style={{ 
                animationDelay: `${0.15 + index * 0.05}s`,
                '--role-color': user.role === 'Admin' ? '#ef4444' : user.role === 'Manager' ? '#f59e0b' : '#10b981'
              }}
            >
              <div className="user-card-header" style={{ background: getRoleGradient(user.role) }}>
                <div className="user-avatar">
                  <User size={32} />
                </div>
                <div className="user-card-actions">
                  <button className="btn-icon btn-icon-sm" title="Edit">
                    <Edit2 size={14} />
                  </button>
                  <button 
                    className="btn-icon btn-icon-sm btn-icon-danger" 
                    onClick={() => handleDelete(user._id, user.username)}
                    title="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <div className="user-card-body">
                <h3 className="user-name">{user.username}</h3>
                <div className="user-role">{getRoleBadge(user.role)}</div>
                <div className="user-meta">
                  <div className="user-meta-item">
                    <Calendar size={14} />
                    <span>Joined {new Date(user.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <style>{`
        .users-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }
        .user-card {
          background: var(--card-bg, #fff);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid var(--border-color, #e2e8f0);
        }
        .user-card-loaded {
          opacity: 1;
          transform: translateY(0);
        }
        .user-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 40px -10px rgba(0,0,0,0.15);
        }
        .user-card-header {
          position: relative;
          padding: 24px;
          display: flex;
          justify-content: center;
          align-items: flex-start;
        }
        .user-avatar {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: rgba(255,255,255,0.2);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          border: 3px solid rgba(255,255,255,0.3);
        }
        .user-card-actions {
          position: absolute;
          top: 12px;
          right: 12px;
          display: flex;
          gap: 6px;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .user-card:hover .user-card-actions {
          opacity: 1;
        }
        .user-card-body {
          padding: 20px;
          text-align: center;
        }
        .user-name {
          font-size: 1.25rem;
          font-weight: 700;
          margin: 0 0 8px;
          color: var(--text-primary, #1e293b);
        }
        .user-role {
          margin-bottom: 16px;
        }
        .user-meta {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .user-meta-item {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          font-size: 0.85rem;
          color: var(--text-secondary, #64748b);
        }
        .btn-icon-sm {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          cursor: pointer;
          background: rgba(255,255,255,0.2);
          color: white;
          transition: all 0.2s;
        }
        .btn-icon-sm:hover {
          background: rgba(255,255,255,0.3);
        }
        .btn-icon-danger {
          background: rgba(239, 68, 68, 0.8);
        }
        .btn-icon-danger:hover {
          background: #ef4444;
        }
        @media (max-width: 768px) {
          .users-grid {
            grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
            gap: 16px;
          }
        }
        @media (max-width: 480px) {
          .users-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Add User Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 450 }}>
            <div className="modal-header">
              <h3>Add New User</h3>
              <button className="btn-icon" onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleCreateUser}>
              <div className="modal-body">
                <div style={{ marginBottom: 16 }}>
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newUser.username}
                    onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                    required
                    minLength={3}
                    maxLength={30}
                  />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={newUser.password}
                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                    required
                    minLength={6}
                  />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label className="form-label">Role</label>
                  <select
                    className="form-control"
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                    required
                  >
                    <option value="SalesStaff">Sales Staff</option>
                    <option value="PurchaseStaff">Purchase Staff</option>
                    <option value="Manager">Manager</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={modalLoading}>
                  {modalLoading ? 'Creating...' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;

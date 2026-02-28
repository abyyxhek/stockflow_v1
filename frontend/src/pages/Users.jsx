import React, { useEffect, useState } from 'react';
import { Plus, Search, Edit2, Trash2, Users as UsersIcon, Shield } from 'lucide-react';
import API from '../utils/api';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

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
    const colors = { Admin: 'danger', Manager: 'warning', Storekeeper: 'success' };
    return <span className={`badge badge-${colors[role] || 'primary'}`}>{role}</span>;
  };

  const handleDelete = async (userId, username) => {
    if (window.confirm(`Are you sure you want to delete user "${username}"? This action cannot be undone.`)) {
      try {
        await API.delete(`/users/${userId}`);
        // Refresh list
        fetchData();
      } catch (err) {
        console.error("Error deleting user", err);
        alert(err.response?.data?.msg || 'Failed to delete user');
      }
    }
  };

  if (loading) return <div className="main-content"><div className="loading-container"><div className="spinner"></div></div></div>;

  return (
    <div className="main-content">
      <div className={`page-header ${isLoaded ? 'page-header-loaded' : ''}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
        <div><h1>Users</h1><p>Manage system users and permissions</p></div>
        <button className="btn btn-primary"><Plus size={18} />Add User</button>
      </div>

      <div className={`card ${isLoaded ? 'card-loaded' : ''}`} style={{ marginBottom: 20, animationDelay: '0.1s' }}>
        <div className="card-body" style={{ padding: '16px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Search size={20} style={{ color: 'var(--text-secondary)' }} />
            <input type="text" className="form-control" placeholder="Search users..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ flex: 1, border: 'none', padding: '8px 0', background: 'transparent' }} />
          </div>
        </div>
      </div>

      <div className={`card ${isLoaded ? 'card-loaded' : ''}`} style={{ animationDelay: '0.2s' }}>
        {filteredUsers.length === 0 ? (
          <div className="empty-state"><UsersIcon size={48} /><h4>No users found</h4><p>Add your first user to get started</p></div>
        ) : (
          <div className="table-container">
            <table>
              <thead><tr><th>Username</th><th>Role</th><th>Created At</th><th>Actions</th></tr></thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user._id}>
                    <td style={{ fontWeight: 600 }}>{user.username}</td>
                    <td>{getRoleBadge(user.role)}</td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button className="btn btn-sm btn-secondary"><Edit2 size={14} /></button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(user._id, user.username)}
                          title="Delete User"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Users;

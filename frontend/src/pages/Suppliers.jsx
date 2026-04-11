import React, { useEffect, useState } from 'react';
import { Plus, Search, Edit2, Trash2, Truck, X, Save, Mail, Phone, MapPin, User } from 'lucide-react';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';

const Suppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const { user } = useAuth();
  const isAdmin = user?.role === 'Admin';
  const isManager = user?.role === 'Manager';
  const canAddSupplier = user?.role === 'Admin' || user?.role === 'Manager';
  const canEditSupplier = user?.role === 'Admin' || user?.role === 'Manager';
  const [formData, setFormData] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: ''
  });

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    setLoading(true);
    try {
      const res = await API.get('/suppliers');
      setSuppliers(res.data || []);
    } catch (err) {
      console.error("Error loading suppliers:", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredSuppliers = suppliers.filter(supplier => {
    const search = searchTerm.toLowerCase();
    return (
      supplier.name?.toLowerCase().includes(search) ||
      supplier.contactPerson?.toLowerCase().includes(search) ||
      supplier.email?.toLowerCase().includes(search) ||
      supplier.phone?.toLowerCase().includes(search)
    );
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      alert('Supplier name is required');
      return;
    }

    try {
      if (editId) {
        await API.put(`/suppliers/${editId}`, formData);
        alert('Supplier updated successfully!');
      } else {
        await API.post('/suppliers', formData);
        alert('Supplier added successfully!');
      }
      resetForm();
      fetchSuppliers();
    } catch (err) {
      console.error('Error saving supplier:', err);
      alert(err.response?.data?.msg || 'Failed to save supplier');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddClick = () => {
    setEditId(null);
    setFormData({ name: '', contactPerson: '', email: '', phone: '', address: '' });
    setShowForm(true);
  };

  const handleEditClick = (supplier) => {
    setEditId(supplier._id);
    setFormData({
      name: supplier.name || '',
      contactPerson: supplier.contactPerson || '',
      email: supplier.email || '',
      phone: supplier.phone || '',
      address: supplier.address || ''
    });
    setShowForm(true);
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteClick = async (id) => {
    if (window.confirm('Are you sure you want to delete this supplier?')) {
      try {
        await API.delete(`/suppliers/${id}`);
        alert('Supplier deleted successfully!');
        fetchSuppliers();
      } catch (err) {
        console.error(err);
        alert(err.response?.data?.msg || 'Failed to delete supplier');
      }
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditId(null);
    setFormData({ name: '', contactPerson: '', email: '', phone: '', address: '' });
  };

  return (
    <div className="main-content">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700 }}>Suppliers</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)' }}>Manage your suppliers and vendors</p>
        </div>
        {!showForm && canAddSupplier && (
          <button className="btn btn-primary" onClick={handleAddClick}>
            <Plus size={18} /> Add Supplier
          </button>
        )}
      </div>

      {/* Add/Edit Form Section */}
      {showForm && (
        <div style={{ 
          background: 'var(--card-bg)', 
          borderRadius: 12, 
          border: '1px solid var(--border-color)', 
          marginBottom: 24,
          overflow: 'hidden'
        }}>
          <div style={{
            padding: '16px 20px', 
            borderBottom: '1px solid var(--border-color)',
            background: 'var(--bg-color)',
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center'
          }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>
              {editId ? 'Edit Supplier' : 'Add New Supplier'}
            </h3>
            <button 
              onClick={resetForm} 
              style={{ 
                background: 'none', 
                border: 'none', 
                cursor: 'pointer', 
                padding: 4,
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleSubmit} style={{ padding: 20 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: '0.9rem' }}>Supplier Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                  placeholder="Enter supplier name"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: '0.9rem' }}>Contact Person</label>
                <input
                  type="text"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Enter contact person"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: '0.9rem' }}>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Enter email"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: '0.9rem' }}>Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Enter phone"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: '0.9rem' }}>Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Enter address"
                />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 20, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-text" onClick={resetForm}>Cancel</button>
              <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Save size={16} />
                {editId ? 'Update Supplier' : 'Save Supplier'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search */}
      {!showForm && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'var(--card-bg)', borderRadius: 8, border: '1px solid var(--border-color)' }}>
            <Search size={20} style={{ color: 'var(--text-secondary)' }} />
            <input 
              type="text" 
              placeholder="Search suppliers..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: '0.95rem' }}
            />
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {filteredSuppliers.length} of {suppliers.length} suppliers
            </span>
          </div>
        </div>
      )}

      {/* Suppliers Grid */}
      {loading ? (
        <div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>
      ) : filteredSuppliers.length === 0 ? (
        <div style={{ padding: 60, textAlign: 'center', color: 'var(--text-secondary)', background: 'var(--card-bg)', borderRadius: 12, border: '1px solid var(--border-color)' }}>
          <Truck size={48} style={{ opacity: 0.5, marginBottom: 16 }} />
          <h3>No suppliers found</h3>
          <p>{searchTerm ? 'Try a different search term' : 'Add your first supplier to get started'}</p>
          {!searchTerm && !showForm && canAddSupplier && (
            <button className="btn btn-primary" onClick={handleAddClick} style={{ marginTop: 16 }}>
              <Plus size={18} /> Add Supplier
            </button>
          )}
        </div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: 20 
        }}>
          {filteredSuppliers.map((supplier) => (
            <div 
              key={supplier._id}
              className="grid-card"
              style={{ 
                background: 'var(--card-bg)', 
                borderRadius: 12, 
                border: '1px solid var(--border-color)',
                overflow: 'hidden'
              }}
            >
              {/* Card Header */}
              <div style={{ 
                padding: '16px 20px', 
                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                gap: 12
              }}>
                <div style={{ 
                  width: 48, 
                  height: 48, 
                  borderRadius: '50%', 
                  background: 'rgba(255, 255, 255, 0.2)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center' 
                }}>
                  <Truck size={24} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 600 }}>{supplier.name}</h3>
                  {supplier.contactPerson && (
                    <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>{supplier.contactPerson}</span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: 16 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {supplier.email && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <Mail size={18} style={{ color: 'var(--text-secondary)' }} />
                      <span style={{ fontSize: '1rem' }}>{supplier.email}</span>
                    </div>
                  )}
                  {supplier.phone && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <Phone size={18} style={{ color: 'var(--text-secondary)' }} />
                      <span style={{ fontSize: '1rem' }}>{supplier.phone}</span>
                    </div>
                  )}
                  {supplier.address && (
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                      <MapPin size={18} style={{ color: 'var(--text-secondary)', marginTop: 2 }} />
                      <span style={{ fontSize: '1rem' }}>{supplier.address}</span>
                    </div>
                  )}
                  {!supplier.email && !supplier.phone && !supplier.address && (
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontStyle: 'italic' }}>
                      No additional contact details
                    </div>
                  )}
                </div>

                {/* Actions - Admin and Manager can edit and delete */}
                {canEditSupplier && (
                  <div style={{ display: 'flex', gap: 8, marginTop: 16, paddingTop: 12, borderTop: '1px solid var(--border-color)' }}>
                    <button 
                      className="btn btn-secondary" 
                      onClick={() => handleEditClick(supplier)}
                      style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                    >
                      <Edit2 size={16} /> Edit
                    </button>
                    <button 
                      className="btn btn-danger" 
                      onClick={() => handleDeleteClick(supplier._id)}
                      style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Suppliers;

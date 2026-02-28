import React, { useEffect, useState } from 'react';
import { Plus, Search, Edit2, Trash2, Folder, X, Save, Palette } from 'lucide-react';
import API from '../utils/api';

const DEFAULT_COLORS = ['#4f46e5', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#14b8a6'];

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: '#4f46e5'
  });

  useEffect(() => { 
    fetchData(); 
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await API.get('/categories');
      setCategories(res.data || []);
    } catch (err) {
      console.error("Error loading data", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredCategories = categories.filter(c => 
    c.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      alert('Category name is required');
      return;
    }

    try {
      if (editId) {
        await API.put(`/categories/${editId}`, formData);
        alert('Category updated successfully!');
      } else {
        await API.post('/categories', formData);
        alert('Category added successfully!');
      }
      resetForm();
      fetchData();
    } catch (err) {
      console.error('Error saving category:', err);
      alert(err.response?.data?.msg || 'Failed to save category');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleColorSelect = (color) => {
    setFormData({ ...formData, color });
  };

  const handleAddClick = () => {
    setEditId(null);
    setFormData({ name: '', description: '', color: '#4f46e5' });
    setShowForm(true);
  };

  const handleEditClick = (category) => {
    setEditId(category._id);
    setFormData({
      name: category.name || '',
      description: category.description || '',
      color: category.color || '#4f46e5'
    });
    setShowForm(true);
  };

  const handleDeleteClick = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await API.delete(`/categories/${id}`);
        alert('Category deleted successfully!');
        fetchData();
      } catch (err) {
        console.error(err);
        alert(err.response?.data?.msg || 'Failed to delete category');
      }
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditId(null);
    setFormData({ name: '', description: '', color: '#4f46e5' });
  };

  if (loading) {
    return (
      <div className="main-content">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700 }}>Categories</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)' }}>
            {categories.length} {categories.length === 1 ? 'category' : 'categories'} total
          </p>
        </div>
      </div>

      {/* Add/Edit Form */}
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
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600 }}>
              {editId ? 'Edit Category' : 'Add New Category'}
            </h3>
            <button 
              onClick={resetForm} 
              style={{ 
                background: 'none', 
                border: 'none', 
                cursor: 'pointer', 
                padding: 4,
                color: 'var(--text-secondary)'
              }}
            >
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleSubmit} style={{ padding: 20 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 20 }}>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, fontSize: '0.9rem' }}>
                  Category Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                  placeholder="e.g., Electronics, Clothing, Food"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, fontSize: '0.9rem' }}>
                  Description
                </label>
                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Brief description of this category"
                />
              </div>
            </div>
            
            {/* Color Picker */}
            <div style={{ marginTop: 20 }}>
              <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, fontSize: '0.9rem' }}>
                <Palette size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                Chart Color
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                {/* Custom color input */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <input
                    type="color"
                    name="color"
                    value={formData.color || '#4f46e5'}
                    onChange={handleInputChange}
                    style={{ width: 40, height: 40, padding: 0, border: '2px solid var(--border-color)', borderRadius: 8, cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
                    {formData.color?.toUpperCase() || '#4F46E5'}
                  </span>
                </div>
                
                {/* Quick color selection */}
                <div style={{ display: 'flex', gap: 6 }}>
                  {DEFAULT_COLORS.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => handleColorSelect(color)}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 6,
                        background: color,
                        border: formData.color === color ? '3px solid var(--text-primary)' : '2px solid transparent',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Preview */}
            <div style={{ marginTop: 20, padding: 16, background: 'var(--bg-color)', borderRadius: 8 }}>
              <p style={{ margin: '0 0 8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Preview</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ 
                  width: 32, 
                  height: 32, 
                  borderRadius: 6, 
                  background: formData.color || '#4f46e5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '0.9rem'
                }}>
                  {formData.name ? formData.name.charAt(0).toUpperCase() : 'C'}
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>{formData.name || 'Category Name'}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{formData.description || 'No description'}</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 20, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-text" onClick={resetForm}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Save size={16} />
                {editId ? 'Update Category' : 'Save Category'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search & Add */}
      {!showForm && (
        <div style={{ marginBottom: 20, display: 'flex', gap: 12 }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'var(--card-bg)', borderRadius: 8, border: '1px solid var(--border-color)' }}>
            <Search size={20} style={{ color: 'var(--text-secondary)' }} />
            <input
              type="text"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: '0.95rem' }}
            />
          </div>
          <button className="btn btn-primary" onClick={handleAddClick}>
            <Plus size={18} /> Add Category
          </button>
        </div>
      )}

      {/* Categories Table */}
      <div style={{ background: 'var(--card-bg)', borderRadius: 12, border: '1px solid var(--border-color)', overflow: 'hidden' }}>
        {filteredCategories.length === 0 ? (
          <div style={{ padding: 60, textAlign: 'center', color: 'var(--text-secondary)' }}>
            <Folder size={48} style={{ opacity: 0.5, marginBottom: 16 }} />
            <h3>No categories found</h3>
            <p>{searchTerm ? 'Try a different search term' : 'Add your first category to get started'}</p>
            {!searchTerm && !showForm && (
              <button className="btn btn-primary" onClick={handleAddClick} style={{ marginTop: 16 }}>
                <Plus size={18} /> Add Category
              </button>
            )}
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--bg-color)' }}>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', width: 60 }}>Color</th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem' }}>Category Name</th>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem' }}>Description</th>
                <th style={{ padding: '12px 16px', textAlign: 'center', fontWeight: 600, fontSize: '0.85rem', width: 100 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCategories.map((category) => (
                <tr key={category._id} style={{ borderTop: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ 
                      width: 32, 
                      height: 32, 
                      borderRadius: 6, 
                      background: category.color || '#4f46e5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 600,
                      fontSize: '0.85rem'
                    }}>
                      {category.name.charAt(0).toUpperCase()}
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px', fontWeight: 600 }}>{category.name}</td>
                  <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{category.description || '-'}</td>
                  <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                    <button 
                      className="btn btn-sm btn-secondary" 
                      onClick={() => handleEditClick(category)}
                      style={{ marginRight: 4 }}
                      title="Edit"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button 
                      className="btn btn-sm btn-danger" 
                      onClick={() => handleDeleteClick(category._id)}
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Categories;

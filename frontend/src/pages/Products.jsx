import React, { useEffect, useState } from 'react';
import { Plus, Search, Edit2, Trash2, Package, Download, X, Save } from 'lucide-react';
import API from '../utils/api';
import { exportToCSV } from '../utils/csvExport';
import { useAuth } from '../context/AuthContext';

// Predefined categories with colors
const CATEGORIES = [
  { name: 'Clothing', color: '#4f46e5' },
  { name: 'Food and Beverages', color: '#22c55e' },
  { name: 'Electronics', color: '#f59e0b' },
  { name: 'Home and Gardens', color: '#ef4444' }
];

const Products = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [expiryFilter, setExpiryFilter] = useState('all'); // all, expiring, expired, non-food
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  
  // Permission checks
  const isAdmin = user?.role === 'Admin';
  const isManager = user?.role === 'Manager';
  const isPurchaseStaff = user?.role === 'PurchaseStaff';
  const isSalesStaff = user?.role === 'SalesStaff';
  const canAddProduct = user?.role === 'Admin' || user?.role === 'Manager' || user?.role === 'PurchaseStaff';
  const canEditProduct = user?.role === 'Admin' || user?.role === 'Manager' || user?.role === 'PurchaseStaff' || user?.role === 'SalesStaff';
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    costPrice: '',
    quantity: '',
    minStockLevel: '',
    supplierId: '',
    image: '',
    expireDate: '',
    isFoodProduct: false
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const prodRes = await API.get('/products');
      setProducts(prodRes.data || []);
      const supRes = await API.get('/suppliers');
      setSuppliers(supRes.data || []);
    } catch (err) {
      console.error("Error loading data", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.category.trim() || !formData.supplierId) {
      alert('Product name, category, and supplier are required');
      return;
    }

    const productData = {
      name: formData.name,
      category: formData.category,
      price: parseFloat(formData.price) || 0,
      costPrice: parseFloat(formData.costPrice) || 0,
      quantity: parseInt(formData.quantity) || 0,
      minStockLevel: parseInt(formData.minStockLevel) || 10,
      supplierId: formData.supplierId,
      image: formData.image,
      expireDate: formData.expireDate ? new Date(formData.expireDate) : null,
      isFoodProduct: formData.isFoodProduct || false
    };

    // Only add productId for new products
    if (!editId) {
      productData.productId = 'PRD' + Date.now().toString().slice(-6);
    }

    try {
      if (editId) {
        await API.put(`/products/${editId}`, productData);
        alert('Product updated successfully!');
      } else {
        await API.post('/products/add', productData);
        alert('Product added successfully!');
      }
      resetForm();
      fetchData();
    } catch (err) {
      console.error('Error saving product:', err);
      alert(err.response?.data?.msg || 'Failed to save product');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddClick = () => {
    setEditId(null);
    setFormData({ name: '', category: '', price: '', costPrice: '', quantity: '', minStockLevel: '', supplierId: '', image: '', expireDate: '', isFoodProduct: false });
    setShowForm(true);
  };

  const handleEditClick = (product) => {
    setEditId(product._id);
    setFormData({
      name: product.name || '',
      category: product.category || '',
      price: product.price?.toString() || '',
      costPrice: product.costPrice?.toString() || '',
      quantity: product.quantity?.toString() || '',
      minStockLevel: product.minStockLevel?.toString() || '5',
      supplierId: product.supplierId || '',
      image: product.image || '',
      expireDate: product.expireDate ? new Date(product.expireDate).toISOString().split('T')[0] : '',
      isFoodProduct: product.isFoodProduct || false
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await API.delete(`/products/${id}`);
        alert('Product deleted successfully!');
        fetchData();
      } catch (err) {
        alert(err.response?.data?.msg || 'Failed to delete product');
      }
    }
  };

  const handleExportCSV = () => {
    const dataToExport = filteredProducts.map(p => ({
      ID: p.productId,
      Name: p.name,
      Category: p.category,
      SupplierID: p.supplierId,
      CostPrice: p.costPrice || 0,
      SellingPrice: p.price,
      ProfitPerUnit: (p.price - (p.costPrice || 0)),
      Quantity: p.quantity,
      TotalValue: p.price * p.quantity,
      TotalCost: (p.costPrice || 0) * p.quantity,
      TotalProfit: (p.price - (p.costPrice || 0)) * p.quantity,
      MinStock: p.minStockLevel || 10,
      IsFoodProduct: p.isFoodProduct ? 'Yes' : 'No',
      ExpireDate: p.expireDate ? new Date(p.expireDate).toLocaleDateString() : 'N/A',
      DaysUntilExpiry: p.expireDate ? Math.ceil((new Date(p.expireDate) - new Date()) / (1000 * 60 * 60 * 24)) : 'N/A'
    }));
    exportToCSV(dataToExport, `products-${new Date().toISOString().split('T')[0]}`);
  };

  const resetForm = () => {
    setShowForm(false);
    setEditId(null);
    setFormData({ name: '', category: '', price: '', costPrice: '', quantity: '', minStockLevel: '', supplierId: '', image: '', expireDate: '', isFoodProduct: false });
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.productId?.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Expiry filter
    let matchesExpiry = true;
    if (expiryFilter !== 'all') {
      const now = new Date();
      const expireDate = p.expireDate ? new Date(p.expireDate) : null;
      const daysUntilExpiry = expireDate ? Math.ceil((expireDate - now) / (1000 * 60 * 60 * 24)) : null;
      
      switch (expiryFilter) {
        case 'expired':
          matchesExpiry = daysUntilExpiry !== null && daysUntilExpiry <= 0;
          break;
        case 'expiring':
          matchesExpiry = daysUntilExpiry !== null && daysUntilExpiry > 0 && daysUntilExpiry <= 30;
          break;
        case 'ok':
          matchesExpiry = daysUntilExpiry === null || daysUntilExpiry > 30;
          break;
        case 'food':
          matchesExpiry = p.isFoodProduct === true;
          break;
        case 'non-food':
          matchesExpiry = p.isFoodProduct !== true;
          break;
        default:
          matchesExpiry = true;
      }
    }
    
    return matchesSearch && matchesExpiry;
  });

  const getCategoryColor = (categoryName) => {
    const cat = CATEGORIES.find(c => c.name === categoryName);
    return cat ? cat.color : '#6b7280';
  };

  return (
    <div className="main-content">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700 }}>Products</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)' }}>Manage your inventory items</p>
        </div>
        {!showForm && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className="btn btn-secondary" onClick={handleExportCSV}>
              <Download size={18} /> Export CSV
            </button>
            {canAddProduct && (
              <button className="btn btn-primary" onClick={handleAddClick}>
                <Plus size={18} /> Add Product
              </button>
            )}
          </div>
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
              {editId ? 'Edit Product' : 'Add New Product'}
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
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: '0.9rem' }}>Product Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                  placeholder="Enter product name"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: '0.9rem' }}>Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: 8 }}
                >
                  <option value="">Select Category</option>
                  {CATEGORIES.map(cat => (
                    <option key={cat.name} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: '0.9rem' }}>Supplier *</label>
                <select
                  name="supplierId"
                  value={formData.supplierId}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: 8 }}
                >
                  <option value="">Select Supplier</option>
                  {suppliers.map(s => (
                    <option key={s._id} value={s._id}>{s.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: '0.9rem' }}>Cost Price (Rs)</label>
                <input
                  type="number"
                  name="costPrice"
                  value={formData.costPrice}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: '0.9rem' }}>Selling Price (Rs)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: '0.9rem' }}>Profit (Rs)</label>
                <div style={{ 
                  padding: '10px 12px', 
                  background: (parseFloat(formData.price || 0) - parseFloat(formData.costPrice || 0)) >= 0 ? '#f0fdf4' : '#fef2f2',
                  color: (parseFloat(formData.price || 0) - parseFloat(formData.costPrice || 0)) >= 0 ? '#16a34a' : '#dc2626',
                  borderRadius: 8,
                  fontWeight: 600
                }}>
                  Rs{((parseFloat(formData.price || 0) - parseFloat(formData.costPrice || 0))).toFixed(2)}
                </div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: '0.9rem' }}>Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="0"
                  min="0"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: '0.9rem' }}>Product Image URL</label>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="https://example.com/image.jpg"
                />
                {formData.image && (
                  <div style={{ marginTop: 8 }}>
                    <img 
                      src={formData.image} 
                      alt="Preview" 
                      style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 8 }} 
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  </div>
                )}
              </div>
              {/* Food Product Fields */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: 'var(--bg-color)', borderRadius: 8, border: '1px solid var(--border-color)' }}>
                <input
                  type="checkbox"
                  name="isFoodProduct"
                  id="isFoodProduct"
                  checked={formData.isFoodProduct}
                  onChange={(e) => setFormData({ ...formData, isFoodProduct: e.target.checked })}
                  style={{ width: 18, height: 18, cursor: 'pointer' }}
                />
                <label htmlFor="isFoodProduct" style={{ cursor: 'pointer', fontWeight: 500, fontSize: '0.9rem' }}>
                  This is a food product
                </label>
              </div>
              {formData.isFoodProduct && (
                <div>
                  <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: '0.9rem' }}>Expiration Date</label>
                  <input
                    type="date"
                    name="expireDate"
                    value={formData.expireDate}
                    onChange={handleInputChange}
                    className="form-control"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              )}
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 20, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-text" onClick={resetForm}>Cancel</button>
              <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Save size={16} />
                {editId ? 'Update Product' : 'Save Product'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search Bar */}
      {!showForm && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'var(--card-bg)', borderRadius: 8, border: '1px solid var(--border-color)' }}>
            <Search size={20} style={{ color: 'var(--text-secondary)' }} />
            <input
              type="text"
              placeholder="Search products by name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: '0.95rem' }}
            />
            <select
              value={expiryFilter}
              onChange={(e) => setExpiryFilter(e.target.value)}
              style={{
                padding: '6px 12px',
                borderRadius: 6,
                border: '1px solid var(--border-color)',
                background: 'var(--bg-color)',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              <option value="all">All Products</option>
              <option value="expiring">Expiring Soon (30 days)</option>
              <option value="expired">Expired</option>
              <option value="ok">Not Expiring (30+ days)</option>
              <option value="food">Food Products</option>
              <option value="non-food">Non-Food Products</option>
            </select>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {filteredProducts.length} of {products.length} products
            </span>
          </div>
        </div>
      )}

      {/* Products Grid */}
      {loading ? (
        <div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>
      ) : filteredProducts.length === 0 ? (
        <div style={{ padding: 60, textAlign: 'center', color: 'var(--text-secondary)', background: 'var(--card-bg)', borderRadius: 12, border: '1px solid var(--border-color)' }}>
          <Package size={48} style={{ opacity: 0.5, marginBottom: 16 }} />
          <h3>No products found</h3>
          <p>{searchTerm ? 'Try adjusting your search' : 'Add your first product to get started'}</p>
          {!searchTerm && !showForm && canAddProduct && (
            <button className="btn btn-primary" onClick={handleAddClick} style={{ marginTop: 16 }}>
              <Plus size={18} /> Add Product
            </button>
          )}
        </div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: 20 
        }}>
          {filteredProducts.map((product) => (
            <div 
              key={product._id}
              className="grid-card"
              style={{ 
                background: 'var(--card-bg)', 
                borderRadius: 12, 
                border: '1px solid var(--border-color)',
                overflow: 'hidden'
              }}
            >
              {/* Card Header with Category Color */}
              <div style={{ 
                padding: '12px 16px', 
                background: getCategoryColor(product.category),
                color: 'white',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ fontWeight: 600, fontSize: '1rem' }}>{product.category}</span>
                <span style={{ 
                  background: product.quantity <= product.minStockLevel ? 'rgba(239, 68, 68, 0.9)' : 'rgba(255, 255, 255, 0.2)',
                  padding: '4px 10px', 
                  borderRadius: 4, 
                  fontSize: '0.85rem',
                  fontWeight: 600
                }}>
                  {product.quantity <= product.minStockLevel ? 'Low Stock' : 'In Stock'}
                </span>
              </div>

              {/* Product Image */}
              {product.image ? (
                <div style={{ padding: '0 16px', marginTop: 12 }}>
                  <img 
                    src={product.image} 
                    alt={product.name}
                    style={{ 
                      width: '100%', 
                      height: 150, 
                      objectFit: 'cover', 
                      borderRadius: 8 
                    }}
                  />
                </div>
              ) : (
                <div style={{ 
                  padding: '0 16px', 
                  marginTop: 12,
                  height: 150, 
                  background: 'var(--border-color)', 
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-secondary)'
                }}>
                  <Package size={48} />
                </div>
              )}

              {/* Card Body */}
              <div style={{ padding: 16 }}>
                <div style={{ marginBottom: 12 }}>
                  <h3 style={{ margin: '0 0 4px', fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)' }}>{product.name}</h3>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{product.productId}</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                  <div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Cost Price</span>
                    <div style={{ fontSize: '1rem', fontWeight: 500 }}>Rs {product.costPrice?.toFixed(2) || '0.00'}</div>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Selling Price</span>
                    <div style={{ fontSize: '1rem', fontWeight: 500 }}>Rs {product.price?.toFixed(2)}</div>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Profit</span>
                    <div style={{ 
                      fontSize: '1rem', 
                      fontWeight: 600,
                      color: ((product.price || 0) - (product.costPrice || 0)) >= 0 ? '#16a34a' : '#dc2626'
                    }}>
                      Rs {((product.price || 0) - (product.costPrice || 0)).toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Quantity</span>
                    <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>{product.quantity}</div>
                  </div>
                </div>

                <div style={{ marginBottom: 12 }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Supplier</span>
                  <div style={{ fontSize: '1rem', fontWeight: 500 }}>
                    {suppliers.find(s => s._id === product.supplierId)?.name || '-'}
                  </div>
                </div>

                {/* Expiration Date Display */}
                {product.isFoodProduct && product.expireDate && (
                  <div style={{ 
                    marginBottom: 12, 
                    padding: '8px 12px', 
                    borderRadius: 8,
                    background: (() => {
                      const daysUntilExpiry = Math.ceil((new Date(product.expireDate) - new Date()) / (1000 * 60 * 60 * 24));
                      if (daysUntilExpiry <= 0) return '#fef2f2';
                      if (daysUntilExpiry <= 7) return '#fef2f2';
                      if (daysUntilExpiry <= 14) return '#fffbeb';
                      if (daysUntilExpiry <= 30) return '#f0fdf4';
                      return 'var(--bg-color)';
                    })(),
                    border: '1px solid ' + (() => {
                      const daysUntilExpiry = Math.ceil((new Date(product.expireDate) - new Date()) / (1000 * 60 * 60 * 24));
                      if (daysUntilExpiry <= 0) return '#dc2626';
                      if (daysUntilExpiry <= 7) return '#dc2626';
                      if (daysUntilExpiry <= 14) return '#f59e0b';
                      if (daysUntilExpiry <= 30) return '#22c55e';
                      return 'var(--border-color)';
                    })()
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Expires</span>
                      <span style={{ 
                        fontSize: '0.85rem', 
                        fontWeight: 600,
                        color: (() => {
                          const daysUntilExpiry = Math.ceil((new Date(product.expireDate) - new Date()) / (1000 * 60 * 60 * 24));
                          if (daysUntilExpiry <= 0) return '#dc2626';
                          if (daysUntilExpiry <= 7) return '#dc2626';
                          if (daysUntilExpiry <= 14) return '#d97706';
                          if (daysUntilExpiry <= 30) return '#16a34a';
                          return 'var(--text-primary)';
                        })()
                      }}>
                        {(() => {
                          const daysUntilExpiry = Math.ceil((new Date(product.expireDate) - new Date()) / (1000 * 60 * 60 * 24));
                          if (daysUntilExpiry <= 0) return 'EXPIRED';
                          if (daysUntilExpiry === 1) return 'Tomorrow';
                          if (daysUntilExpiry <= 7) return `${daysUntilExpiry} days`;
                          if (daysUntilExpiry <= 30) return `${daysUntilExpiry} days`;
                          return new Date(product.expireDate).toLocaleDateString();
                        })()}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                      {new Date(product.expireDate).toLocaleDateString()}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div style={{ display: 'flex', gap: 8, marginTop: 16, paddingTop: 12, borderTop: '1px solid var(--border-color)' }}>
                  {canEditProduct && (
                    <button 
                      className="btn btn-secondary" 
                      onClick={() => handleEditClick(product)}
                      style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                    >
                      <Edit2 size={16} /> Edit
                    </button>
                  )}
                  {isAdmin && (
                    <button 
                      className="btn btn-danger" 
                      onClick={() => handleDelete(product._id)}
                      style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;

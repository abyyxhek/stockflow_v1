import React, { useEffect, useState } from 'react';
import { Plus, Search, ArrowUp, ArrowDown, Activity, Download, Filter, Calendar } from 'lucide-react';
import API from '../utils/api';
import { exportToCSV } from '../utils/csvExport';

const StockMovement = () => {
  const [movements, setMovements] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterProduct, setFilterProduct] = useState('all');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

  const [formData, setFormData] = useState({
    productId: '',
    type: 'In',
    quantity: '',
    reference: ''
  });
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [moveRes, prodRes] = await Promise.all([
        API.get('/movements'),
        API.get('/products')
      ]);
      setMovements(moveRes.data || []);
      setProducts(prodRes.data || []);
    } catch (err) {
      console.error("Error loading data", err);
    } finally {
      setLoading(false);
    }
  };

  // Calculate summary
  const totalStockIn = movements
    .filter(m => m.type === 'In')
    .reduce((sum, m) => sum + (m.quantity || 0), 0);
  
  const totalStockOut = movements
    .filter(m => m.type === 'Out')
    .reduce((sum, m) => sum + (m.quantity || 0), 0);
  
  const netChange = totalStockIn - totalStockOut;

  // Filter movements
  const filteredMovements = movements.filter(m => {
    const product = m.productId;
    const productName = product?.name || '';
    const matchesSearch = productName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || m.type === filterType;
    const matchesProduct = filterProduct === 'all' || product?._id === filterProduct;
    
    let matchesDate = true;
    if (dateRange.start) {
      const moveDate = new Date(m.date || m.createdAt);
      const startDate = new Date(dateRange.start);
      matchesDate = moveDate >= startDate;
    }
    if (dateRange.end && matchesDate) {
      const moveDate = new Date(m.date || m.createdAt);
      const endDate = new Date(dateRange.end);
      endDate.setHours(23, 59, 59);
      matchesDate = moveDate <= endDate;
    }
    
    return matchesSearch && matchesType && matchesProduct && matchesDate;
  }).sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt));

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitLoading(true);

    try {
      if (!formData.productId) throw new Error("Please select a product");
      if (!formData.quantity || parseFloat(formData.quantity) <= 0) throw new Error("Please enter a valid quantity");

      await API.post('/movements', formData);

      setShowModal(false);
      setFormData({ productId: '', type: 'In', quantity: '', reference: '' });
      fetchData();

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.msg || err.message || 'Failed to record movement');
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleExport = () => {
    const dataToExport = filteredMovements.map(m => ({
      Date: new Date(m.date || m.createdAt).toLocaleDateString(),
      Time: new Date(m.date || m.createdAt).toLocaleTimeString(),
      Type: m.type,
      Product: m.productId?.name || 'N/A',
      Quantity: m.quantity,
      Reference: m.reference || m.recordedBy || '-',
      CreatedBy: m.recordedBy || '-'
    }));
    exportToCSV(dataToExport, `stock-movements-${new Date().toISOString().split('T')[0]}`);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilterType('all');
    setFilterProduct('all');
    setDateRange({ start: '', end: '' });
  };

  if (loading) return (
    <div className="main-content">
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    </div>
  );

  return (
    <div className="main-content">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700 }}>Stock Movement</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)' }}>Track inventory in and out</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary" onClick={() => setShowFilters(!showFilters)}>
            <Filter size={18} /> Filters
          </button>
          <button className="btn btn-secondary" onClick={handleExport}>
            <Download size={18} /> Export
          </button>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={18} />Record Movement
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 24 }}>
        <div style={{ background: 'var(--card-bg)', padding: 20, borderRadius: 12, border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ padding: 10, borderRadius: 8, background: '#dcfce7' }}>
              <ArrowDown size={20} color="#16a34a" />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Stock In</p>
              <h3 style={{ margin: 0, fontSize: '1.5rem', color: '#16a34a' }}>{totalStockIn}</h3>
            </div>
          </div>
        </div>

        <div style={{ background: 'var(--card-bg)', padding: 20, borderRadius: 12, border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ padding: 10, borderRadius: 8, background: '#fee2e2' }}>
              <ArrowUp size={20} color="#dc2626" />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Stock Out</p>
              <h3 style={{ margin: 0, fontSize: '1.5rem', color: '#dc2626' }}>{totalStockOut}</h3>
            </div>
          </div>
        </div>

        <div style={{ background: 'var(--card-bg)', padding: 20, borderRadius: 12, border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ padding: 10, borderRadius: 8, background: netChange >= 0 ? '#dbeafe' : '#fef3c7' }}>
              <Activity size={20} color={netChange >= 0 ? '#2563eb' : '#d97706'} />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Net Change</p>
              <h3 style={{ margin: 0, fontSize: '1.5rem', color: netChange >= 0 ? '#2563eb' : '#d97706' }}>
                {netChange >= 0 ? '+' : ''}{netChange}
              </h3>
            </div>
          </div>
        </div>

        <div style={{ background: 'var(--card-bg)', padding: 20, borderRadius: 12, border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ padding: 10, borderRadius: 8, background: '#f3e8ff' }}>
              <Activity size={20} color="#9333ea" />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Total Movements</p>
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{movements.length}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div style={{ background: 'var(--card-bg)', padding: 20, borderRadius: 12, border: '1px solid var(--border-color)', marginBottom: 24 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div style={{ flex: 1, minWidth: 200 }}>
              <label style={{ display: 'block', marginBottom: 6, fontSize: '0.85rem', fontWeight: 500 }}>Search Product</label>
              <input
                type="text"
                placeholder="Search by product name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-control"
              />
            </div>
            <div style={{ minWidth: 150 }}>
              <label style={{ display: 'block', marginBottom: 6, fontSize: '0.85rem', fontWeight: 500 }}>Movement Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="form-control"
                style={{ width: '100%' }}
              >
                <option value="all">All Types</option>
                <option value="In">Stock In</option>
                <option value="Out">Stock Out</option>
              </select>
            </div>
            <div style={{ minWidth: 180 }}>
              <label style={{ display: 'block', marginBottom: 6, fontSize: '0.85rem', fontWeight: 500 }}>Product</label>
              <select
                value={filterProduct}
                onChange={(e) => setFilterProduct(e.target.value)}
                className="form-control"
                style={{ width: '100%' }}
              >
                <option value="all">All Products</option>
                {products.map(p => (
                  <option key={p._id} value={p._id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div style={{ minWidth: 140 }}>
              <label style={{ display: 'block', marginBottom: 6, fontSize: '0.85rem', fontWeight: 500 }}>From Date</label>
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                className="form-control"
              />
            </div>
            <div style={{ minWidth: 140 }}>
              <label style={{ display: 'block', marginBottom: 6, fontSize: '0.85rem', fontWeight: 500 }}>To Date</label>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                className="form-control"
              />
            </div>
            <button 
              onClick={clearFilters}
              className="btn btn-text"
              style={{ padding: '10px 16px' }}
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Movements Table */}
      <div style={{ background: 'var(--card-bg)', borderRadius: 12, border: '1px solid var(--border-color)', overflow: 'hidden' }}>
        {filteredMovements.length === 0 ? (
          <div style={{ padding: 60, textAlign: 'center', color: 'var(--text-secondary)' }}>
            <Activity size={48} style={{ opacity: 0.5, marginBottom: 16 }} />
            <h3>No movements found</h3>
            <p>Try adjusting your filters or record a new movement</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--bg-color)' }}>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.85rem' }}>Date & Time</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.85rem' }}>Type</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.85rem' }}>Product</th>
                  <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '0.85rem' }}>Quantity</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.85rem' }}>Reference/Note</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.85rem' }}>Recorded By</th>
                </tr>
              </thead>
              <tbody>
                {filteredMovements.map((movement) => (
                  <tr key={movement._id} style={{ borderTop: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '12px 16px' }}>
                      <div>{new Date(movement.date || movement.createdAt).toLocaleDateString()}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        {new Date(movement.date || movement.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: '4px 10px',
                        borderRadius: 6,
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        background: movement.type === 'In' ? '#dcfce7' : '#fee2e2',
                        color: movement.type === 'In' ? '#16a34a' : '#dc2626'
                      }}>
                        {movement.type === 'In' ? <ArrowDown size={12} /> : <ArrowUp size={12} />}
                        {movement.type === 'In' ? 'Stock In' : 'Stock Out'}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', fontWeight: 600 }}>
                      {movement.productId?.name || 'N/A'}
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 400 }}>
                        Current Stock: {movement.productId?.quantity || 'N/A'}
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px', textAlign: 'right', fontWeight: 600, fontSize: '1.1rem' }}>
                      {movement.type === 'In' ? '+' : '-'}{movement.quantity}
                    </td>
                    <td style={{ padding: '12px 16px' }}>{movement.reference || '-'}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{movement.recordedBy || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Movement Modal */}
      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', zIndex: 1000
        }} onClick={() => setShowModal(false)}>
          <div style={{
            background: 'white', width: '90%', maxWidth: 500,
            borderRadius: 16, overflow: 'hidden'
          }} onClick={e => e.stopPropagation()}>
            <div style={{
              padding: '20px 24px', borderBottom: '1px solid #e2e8f0',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              <h3 style={{ margin: 0 }}>Record Stock Movement</h3>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
            </div>
            <form onSubmit={handleSubmit} style={{ padding: 24 }}>
              {error && (
                <div style={{ padding: 12, background: '#fef2f2', color: '#dc2626', borderRadius: 8, marginBottom: 16 }}>
                  {error}
                </div>
              )}

              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Product</label>
                <select
                  name="productId"
                  className="form-control"
                  value={formData.productId}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%' }}
                >
                  <option value="">Select Product...</option>
                  {products.map(p => (
                    <option key={p._id} value={p._id}>
                      {p.name} (Stock: {p.quantity})
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Movement Type</label>
                <div style={{ display: 'flex', gap: 16 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                    <input
                      type="radio"
                      name="type"
                      value="In"
                      checked={formData.type === 'In'}
                      onChange={handleInputChange}
                    />
                    <span style={{
                      padding: '8px 16px', borderRadius: 8, border: `2px solid ${formData.type === 'In' ? '#16a34a' : '#e2e8f0'}`,
                      background: formData.type === 'In' ? '#dcfce7' : 'transparent',
                      color: formData.type === 'In' ? '#16a34a' : '#64748b',
                      fontWeight: 600
                    }}>
                      <ArrowDown size={14} /> Stock In
                    </span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                    <input
                      type="radio"
                      name="type"
                      value="Out"
                      checked={formData.type === 'Out'}
                      onChange={handleInputChange}
                    />
                    <span style={{
                      padding: '8px 16px', borderRadius: 8, border: `2px solid ${formData.type === 'Out' ? '#dc2626' : '#e2e8f0'}`,
                      background: formData.type === 'Out' ? '#fee2e2' : 'transparent',
                      color: formData.type === 'Out' ? '#dc2626' : '#64748b',
                      fontWeight: 600
                    }}>
                      <ArrowUp size={14} /> Stock Out
                    </span>
                  </label>
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  className="form-control"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  min="1"
                  required
                  style={{ width: '100%' }}
                />
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Reference / Note</label>
                <input
                  type="text"
                  name="reference"
                  className="form-control"
                  value={formData.reference}
                  onChange={handleInputChange}
                  placeholder="e.g. PO Number, Invoice Number"
                  style={{ width: '100%' }}
                />
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 24 }}>
                <button type="button" className="btn btn-text" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitLoading}>
                  {submitLoading ? 'Recording...' : 'Record Movement'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockMovement;

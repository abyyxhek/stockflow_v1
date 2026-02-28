import React, { useEffect, useState } from 'react';
import { BarChart3, Download, FileText, TrendingUp, TrendingDown, Package, DollarSign, AlertTriangle, Users, ShoppingCart } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import API from '../utils/api';
import { exportToCSV } from '../utils/csvExport';

// Predefined categories with colors
const CATEGORIES = [
  { name: 'Clothing', color: '#4f46e5' },
  { name: 'Food and Beverages', color: '#22c55e' },
  { name: 'Electronics', color: '#f59e0b' },
  { name: 'Home and Gardens', color: '#ef4444' }
];

const COLORS = ['#4f46e5', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

const Reports = () => {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [movements, setMovements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reportType, setReportType] = useState('inventory');
  const [dateRange, setDateRange] = useState('all');
  const [timeFilter, setTimeFilter] = useState('all');

  // Get date range based on time filter
  const getDateRange = () => {
    const now = new Date();
    let startDate = null;
    
    switch(timeFilter) {
      case 'weekly':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'monthly':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'yearly':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      default:
        startDate = null;
    }
    return startDate;
  };

  // Filter movements by time range
  const getFilteredMovements = () => {
    const startDate = getDateRange();
    if (!startDate) return movements;
    return movements.filter(m => new Date(m.date) >= startDate);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [productsRes, suppliersRes, movementsRes] = await Promise.all([
        API.get('/products'),
        API.get('/suppliers'),
        API.get('/movements')
      ]);
      setProducts(productsRes.data || []);
      setSuppliers(suppliersRes.data || []);
      setMovements(movementsRes.data || []);
    } catch (err) {
      console.error("Error loading data", err);
    } finally {
      setLoading(false);
    }
  };

  // Calculate metrics
  const totalProducts = products.length;
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
  const totalCost = products.reduce((sum, p) => sum + ((p.costPrice || 0) * p.quantity), 0);
  const totalProfit = totalValue - totalCost;
  const lowStockProducts = products.filter(p => p.quantity <= (p.minStockLevel || 10));
  const outOfStock = products.filter(p => p.quantity === 0);

  // Profit analysis data
  const profitData = products.map(p => ({
    name: p.name,
    costPrice: p.costPrice || 0,
    sellingPrice: p.price,
    profit: (p.price - (p.costPrice || 0)),
    totalProfit: (p.price - (p.costPrice || 0)) * p.quantity,
    quantity: p.quantity,
    margin: ((p.price - (p.costPrice || 0)) / p.price * 100) || 0
  })).sort((a, b) => b.totalProfit - a.totalProfit);

  // Category-wise data
  const categoryData = products.reduce((acc, p) => {
    const cat = p.category || 'Other';
    const existing = acc.find(i => i.name === cat);
    const category = CATEGORIES.find(c => c.name === cat);
    const color = category?.color || COLORS[acc.length % COLORS.length];
    if (existing) {
      existing.value += p.price * p.quantity;
      existing.quantity += p.quantity;
    } else {
      acc.push({ name: cat, value: p.price * p.quantity, quantity: p.quantity, color });
    }
    return acc;
  }, []);

  // Supplier-wise data
  const supplierData = suppliers.map(s => {
    const supplierProducts = products.filter(p => p.supplierId === s._id);
    const value = supplierProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0);
    return { name: s.name, value, count: supplierProducts.length };
  });

  // Top products by value
  const topProducts = [...products]
    .sort((a, b) => (b.price * b.quantity) - (a.price * a.quantity))
    .slice(0, 10)
    .map(p => ({ name: p.name, value: p.price * p.quantity, quantity: p.quantity }));

  // Stock status data
  const stockStatusData = [
    { name: 'In Stock', value: products.filter(p => p.quantity > p.minStockLevel).length },
    { name: 'Low Stock', value: lowStockProducts.length },
    { name: 'Out of Stock', value: outOfStock.length }
  ];

  const handleExport = () => {
    let dataToExport = [];
    let filename = '';
    
    // Get time period suffix
    const getTimeSuffix = () => {
      switch(timeFilter) {
        case 'weekly': return '-last-7-days';
        case 'monthly': return '-this-month';
        case 'yearly': return '-this-year';
        default: return '-all-time';
      }
    };

    switch(reportType) {
      case 'inventory':
        dataToExport = categoryData.map(r => ({ Category: r.name, Value: r.value, Quantity: r.quantity }));
        filename = 'inventory-report';
        break;
      case 'suppliers':
        dataToExport = supplierData.map(s => ({ Supplier: s.name, Value: s.value, Products: s.count }));
        filename = 'supplier-report';
        break;
      case 'profit':
        dataToExport = products.map(p => ({ 
          Product: p.name, 
          Category: p.category,
          SupplierID: p.supplierId,
          CostPrice: p.costPrice || 0, 
          SellingPrice: p.price,
          ProfitPerUnit: (p.price - (p.costPrice || 0)),
          Quantity: p.quantity,
          TotalProfit: (p.price - (p.costPrice || 0)) * p.quantity,
          TotalValue: p.price * p.quantity,
          TotalCost: (p.costPrice || 0) * p.quantity,
          MarginPercent: (((p.price - (p.costPrice || 0)) / p.price * 100) || 0).toFixed(2) + '%'
        }));
        filename = 'profit-report';
        break;
      case 'lowstock':
        dataToExport = lowStockProducts.map(p => ({ Product: p.name, CurrentStock: p.quantity, MinStock: p.minStockLevel }));
        filename = 'low-stock-report';
        break;
      default:
        dataToExport = categoryData;
    }
    exportToCSV(dataToExport, `${filename}${getTimeSuffix()}-${new Date().toISOString().split('T')[0]}`);
  };

  const renderChart = () => {
    switch(reportType) {
      case 'inventory':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={categoryData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        );
      case 'suppliers':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={supplierData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
              <Bar dataKey="value" fill="#22c55e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      case 'profit':
        return (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
              <div style={{ background: '#f0fdf4', padding: 16, borderRadius: 8, textAlign: 'center' }}>
                <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: '#166534' }}>Total Cost</p>
                <h3 style={{ margin: 0, color: '#16a34a' }}>₹{totalCost.toLocaleString()}</h3>
              </div>
              <div style={{ background: '#eff6ff', padding: 16, borderRadius: 8, textAlign: 'center' }}>
                <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: '#1e40af' }}>Total Sales</p>
                <h3 style={{ margin: 0, color: '#2563eb' }}>₹{totalValue.toLocaleString()}</h3>
              </div>
              <div style={{ background: totalProfit >= 0 ? '#f0fdf4' : '#fef2f2', padding: 16, borderRadius: 8, textAlign: 'center' }}>
                <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: totalProfit >= 0 ? '#166534' : '#991b1b' }}>Total Profit</p>
                <h3 style={{ margin: 0, color: totalProfit >= 0 ? '#16a34a' : '#dc2626' }}>₹{totalProfit.toLocaleString()}</h3>
              </div>
              <div style={{ background: '#fef3c7', padding: 16, borderRadius: 8, textAlign: 'center' }}>
                <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: '#92400e' }}>Profit Margin</p>
                <h3 style={{ margin: 0, color: '#d97706' }}>{totalValue > 0 ? ((totalProfit / totalValue) * 100).toFixed(1) : 0}%</h3>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={profitData.slice(0, 10)} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                <Bar dataKey="totalProfit" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      case 'lowstock':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={stockStatusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {stockStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );
      default:
        return null;
    }
  };

  const getReportTitle = () => {
    switch(reportType) {
      case 'inventory': return 'Inventory Value by Category';
      case 'suppliers': return 'Supplier Performance';
      case 'profit': return 'Top Products by Profit';
      case 'lowstock': return 'Stock Status Overview';
      default: return 'Reports';
    }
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
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700 }}>Reports</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)' }}>Analytics and insights for your inventory</p>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="form-control"
            style={{ width: 'auto', padding: '8px 12px' }}
          >
            <option value="all">All Time</option>
            <option value="weekly">This Week</option>
            <option value="monthly">This Month</option>
            <option value="yearly">This Year</option>
          </select>
          <button className="btn btn-primary" onClick={handleExport} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Download size={18} /> Export Report
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
        <div style={{ background: 'var(--card-bg)', padding: 20, borderRadius: 12, border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ padding: 10, borderRadius: 8, background: '#eff6ff' }}>
              <Package size={20} color="#4f46e5" />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Total Products</p>
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{totalProducts}</h3>
            </div>
          </div>
        </div>
        
        <div style={{ background: 'var(--card-bg)', padding: 20, borderRadius: 12, border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ padding: 10, borderRadius: 8, background: '#f0fdf4' }}>
              <DollarSign size={20} color="#22c55e" />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Total Inventory Value</p>
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>₹{totalValue.toLocaleString()}</h3>
            </div>
          </div>
        </div>

        <div style={{ background: 'var(--card-bg)', padding: 20, borderRadius: 12, border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ padding: 10, borderRadius: 8, background: '#fef3c7' }}>
              <TrendingUp size={20} color="#f59e0b" />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Total Profit</p>
              <h3 style={{ margin: 0, fontSize: '1.5rem', color: totalProfit >= 0 ? '#22c55e' : '#ef4444' }}>
                ₹{totalProfit.toLocaleString()}
              </h3>
            </div>
          </div>
        </div>

        <div style={{ background: 'var(--card-bg)', padding: 20, borderRadius: 12, border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ padding: 10, borderRadius: 8, background: '#fef2f2' }}>
              <AlertTriangle size={20} color="#ef4444" />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Low Stock Items</p>
              <h3 style={{ margin: 0, fontSize: '1.5rem', color: lowStockProducts.length > 0 ? '#ef4444' : '#22c55e' }}>
                {lowStockProducts.length}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Report Type Selector */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {[
          { id: 'inventory', label: 'Inventory by Category', icon: Package },
          { id: 'suppliers', label: 'Supplier Performance', icon: Users },
          { id: 'profit', label: 'Profit Analysis', icon: TrendingUp },
          { id: 'lowstock', label: 'Stock Status', icon: AlertTriangle }
        ].map(type => (
          <button
            key={type.id}
            onClick={() => setReportType(type.id)}
            style={{
              padding: '10px 16px',
              borderRadius: 8,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: reportType === type.id ? '#4f46e5' : 'var(--card-bg)',
              color: reportType === type.id ? 'white' : 'var(--text-primary)',
              border: `1px solid ${reportType === type.id ? '#4f46e5' : 'var(--border-color)'}`,
              fontWeight: 500
            }}
          >
            <type.icon size={16} /> {type.label}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div style={{ background: 'var(--card-bg)', borderRadius: 12, border: '1px solid var(--border-color)', marginBottom: 24 }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)' }}>
          <h3 style={{ margin: 0 }}>{getReportTitle()}</h3>
        </div>
        <div style={{ padding: 20 }}>
          {renderChart()}
        </div>
      </div>

      {/* Detailed Profit Table */}
      {reportType === 'profit' && (
        <div style={{ background: 'var(--card-bg)', borderRadius: 12, border: '1px solid var(--border-color)', marginBottom: 24 }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ margin: 0 }}>Product Profit Details</h3>
          </div>
          <div style={{ padding: 0, overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--bg-color)' }}>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.85rem' }}>Product</th>
                  <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '0.85rem' }}>Cost Price</th>
                  <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '0.85rem' }}>Selling Price</th>
                  <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '0.85rem' }}>Profit/Unit</th>
                  <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '0.85rem' }}>Qty</th>
                  <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '0.85rem' }}>Total Profit</th>
                  <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '0.85rem' }}>Margin %</th>
                </tr>
              </thead>
              <tbody>
                {profitData.map((p, i) => (
                  <tr key={i} style={{ borderTop: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '12px 16px', fontWeight: 500 }}>{p.name}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>₹{p.costPrice.toFixed(2)}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>₹{p.sellingPrice.toFixed(2)}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'right', color: p.profit >= 0 ? '#16a34a' : '#dc2626', fontWeight: 600 }}>
                      ₹{p.profit.toFixed(2)}
                    </td>
                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>{p.quantity}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'right', color: p.totalProfit >= 0 ? '#16a34a' : '#dc2626', fontWeight: 600 }}>
                      ₹{p.totalProfit.toLocaleString()}
                    </td>
                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                      <span style={{ 
                        background: p.margin >= 0 ? '#dcfce7' : '#fee2e2',
                        color: p.margin >= 0 ? '#16a34a' : '#dc2626',
                        padding: '2px 8px',
                        borderRadius: 4,
                        fontSize: '0.8rem',
                        fontWeight: 600
                      }}>
                        {p.margin.toFixed(1)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detailed Tables */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 24 }}>
        {/* Top Products Table */}
        <div style={{ background: 'var(--card-bg)', borderRadius: 12, border: '1px solid var(--border-color)' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ margin: 0 }}>Top Products by Value</h3>
          </div>
          <div style={{ padding: 0 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--bg-color)' }}>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.85rem' }}>Product</th>
                  <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '0.85rem' }}>Quantity</th>
                  <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '0.85rem' }}>Value</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.slice(0, 5).map((p, i) => (
                  <tr key={i} style={{ borderTop: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '12px 16px', fontWeight: 500 }}>{p.name}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>{p.quantity}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'right', fontWeight: 600 }}>₹{p.value.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Table */}
        {lowStockProducts.length > 0 && (
          <div style={{ background: 'var(--card-bg)', borderRadius: 12, border: '1px solid var(--border-color)' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)' }}>
              <h3 style={{ margin: 0, color: '#ef4444' }}>Low Stock Alerts</h3>
            </div>
            <div style={{ padding: 0 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'var(--bg-color)' }}>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.85rem' }}>Product</th>
                    <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '0.85rem' }}>Current</th>
                    <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '0.85rem' }}>Min Level</th>
                  </tr>
                </thead>
                <tbody>
                  {lowStockProducts.slice(0, 5).map((p, i) => (
                    <tr key={i} style={{ borderTop: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '12px 16px', fontWeight: 500 }}>{p.name}</td>
                      <td style={{ padding: '12px 16px', textAlign: 'right', color: '#ef4444', fontWeight: 600 }}>{p.quantity}</td>
                      <td style={{ padding: '12px 16px', textAlign: 'right' }}>{p.minStockLevel || 10}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;

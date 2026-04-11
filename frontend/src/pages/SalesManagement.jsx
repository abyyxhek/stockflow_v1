import React, { useState, useEffect, useMemo } from 'react';
import {
  TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Package,
  Calendar, RefreshCw, Search, Filter, Download, Eye, X, CheckCircle,
  AlertCircle, Clock, ArrowUp, ArrowDown, BarChart3, PieChart as PieChartIcon, Activity,
  Receipt, RotateCcw, PackageCheck, Truck, CreditCard, MoreVertical,
  ChevronLeft, ChevronRight, Star, Zap, Target, Award
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './SalesManagement.css';

const SalesManagement = () => {
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState('week');

  // Theme-aware styles
  const theme = {
    bg: isDarkMode ? 'var(--bg-primary)' : '#f8fafc',
    cardBg: isDarkMode ? 'var(--card-bg)' : '#ffffff',
    text: isDarkMode ? 'var(--text-primary)' : '#1e293b',
    textSecondary: isDarkMode ? 'var(--text-secondary)' : '#64748b',
    border: isDarkMode ? 'var(--border-color)' : '#e2e8f0',
    inputBg: isDarkMode ? '#1e293b' : '#ffffff',
    hoverBg: isDarkMode ? '#334155' : '#f1f5f9',
    shadow: isDarkMode ? '0 4px 20px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(0, 0, 0, 0.1)',
    tableHeaderBg: isDarkMode ? '#1e293b' : '#f8fafc',
    tableRowBg: isDarkMode ? '#0f172a' : '#ffffff',
    tableRowAltBg: isDarkMode ? '#1e293b' : '#f8fafc',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6',
    primary: '#4f46e5'
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [ordersRes, productsRes, customersRes] = await Promise.all([
        API.get('/orders').catch(() => ({ data: [] })),
        API.get('/products').catch(() => ({ data: [] })),
        API.get('/customers').catch(() => ({ data: [] }))
      ]);
      setOrders(ordersRes.data?.orders || ordersRes.data || []);
      setProducts(productsRes.data?.products || productsRes.data || []);
      setCustomers(customersRes.data?.customers || customersRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate statistics
  const stats = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayOrders = orders.filter(o => {
      const orderDate = new Date(o.createdAt || o.orderDate);
      orderDate.setHours(0, 0, 0, 0);
      return orderDate.getTime() === today.getTime();
    });

    const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const todayRevenue = todayOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;

    // Calculate growth (mock for demo)
    const lastWeekOrders = orders.slice(0, Math.floor(orders.length * 0.25));
    const thisWeekOrders = orders.slice(Math.floor(orders.length * 0.25));
    const lastWeekRevenue = lastWeekOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const thisWeekRevenue = thisWeekOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const revenueGrowth = lastWeekRevenue > 0 ? ((thisWeekRevenue - lastWeekRevenue) / lastWeekRevenue) * 100 : 0;

    return {
      totalOrders: orders.length,
      todayOrders: todayOrders.length,
      totalRevenue,
      todayRevenue,
      avgOrderValue,
      revenueGrowth,
      totalProducts: products.length,
      totalCustomers: customers.length,
      pendingOrders: orders.filter(o => o.status === 'Pending').length,
      completedOrders: orders.filter(o => o.status === 'Completed').length
    };
  }, [orders, products, customers]);

  // Chart data
  const chartData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    });

    return last7Days.map((day, index) => ({
      name: day,
      sales: Math.floor(Math.random() * 50) + 20,
      revenue: Math.floor(Math.random() * 5000) + 1000,
      orders: Math.floor(Math.random() * 20) + 5
    }));
  }, []);

  const categoryData = useMemo(() => {
    const categories = {};
    products.forEach(p => {
      const cat = p.category || 'Uncategorized';
      categories[cat] = (categories[cat] || 0) + (p.quantity || 0);
    });
    
    const colors = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
    return Object.entries(categories).map(([name, value], index) => ({
      name,
      value,
      color: colors[index % colors.length]
    }));
  }, [products]);

  // Filter orders
  const filteredOrders = useMemo(() => {
    if (!searchTerm) return orders;
    return orders.filter(order => 
      order._id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.status?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [orders, searchTerm]);

  const renderDashboard = () => (
    <div className="sales-dashboard" style={{ background: theme.bg }}>
      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
          <div className="stat-header">
            <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}>
              <ShoppingCart size={20} />
            </div>
            <div className="stat-trend positive">
              <ArrowUp size={14} />
              <span>12%</span>
            </div>
          </div>
          <div className="stat-content">
            <span className="stat-value" style={{ color: theme.text }}>{stats.totalOrders}</span>
            <span className="stat-label" style={{ color: theme.textSecondary }}>Total Orders</span>
          </div>
        </div>

        <div className="stat-card" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
          <div className="stat-header">
            <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
              <DollarSign size={20} />
            </div>
            <div className={`stat-trend ${stats.revenueGrowth >= 0 ? 'positive' : 'negative'}`}>
              {stats.revenueGrowth >= 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
              <span>{Math.abs(stats.revenueGrowth).toFixed(1)}%</span>
            </div>
          </div>
          <div className="stat-content">
            <span className="stat-value" style={{ color: theme.text }}>Rs {stats.totalRevenue.toFixed(2)}</span>
            <span className="stat-label" style={{ color: theme.textSecondary }}>Total Revenue</span>
          </div>
        </div>

        <div className="stat-card" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
          <div className="stat-header">
            <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
              <Clock size={20} />
            </div>
          </div>
          <div className="stat-content">
            <span className="stat-value" style={{ color: theme.text }}>{stats.pendingOrders}</span>
            <span className="stat-label" style={{ color: theme.textSecondary }}>Pending Orders</span>
          </div>
        </div>

        <div className="stat-card" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
          <div className="stat-header">
            <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #06b6d4, #0891b2)' }}>
              <Users size={20} />
            </div>
          </div>
          <div className="stat-content">
            <span className="stat-value" style={{ color: theme.text }}>{stats.totalCustomers}</span>
            <span className="stat-label" style={{ color: theme.textSecondary }}>Total Customers</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-card" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
          <h3 style={{ color: theme.text }}>Sales Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#334155' : '#e2e8f0'} />
              <XAxis dataKey="name" tick={{ fill: theme.textSecondary, fontSize: 12 }} />
              <YAxis tick={{ fill: theme.textSecondary, fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  background: isDarkMode ? '#1e293b' : '#fff', 
                  border: 'none', 
                  borderRadius: 8,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }} 
              />
              <Area type="monotone" dataKey="sales" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
          <h3 style={{ color: theme.text }}>Revenue by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  background: isDarkMode ? '#1e293b' : '#fff', 
                  border: 'none', 
                  borderRadius: 8 
                }} 
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="recent-orders" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
        <h3 style={{ color: theme.text }}>Recent Orders</h3>
        <div className="orders-table">
          <table>
            <thead style={{ background: theme.tableHeaderBg }}>
              <tr>
                <th style={{ color: theme.textSecondary }}>Order ID</th>
                <th style={{ color: theme.textSecondary }}>Customer</th>
                <th style={{ color: theme.textSecondary }}>Amount</th>
                <th style={{ color: theme.textSecondary }}>Status</th>
                <th style={{ color: theme.textSecondary }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((order, index) => (
                <tr key={order._id || index} style={{ background: index % 2 === 0 ? theme.tableRowBg : theme.tableRowAltBg }}>
                  <td style={{ color: theme.text }}>#{order._id?.slice(-6) || 'N/A'}</td>
                  <td style={{ color: theme.text }}>{order.customerName || 'Guest'}</td>
                  <td style={{ color: theme.text }}>Rs {(order.totalAmount || 0).toFixed(2)}</td>
                  <td>
                    <span className={`status-badge ${order.status?.toLowerCase() || 'pending'}`}>
                      {order.status || 'Pending'}
                    </span>
                  </td>
                  <td style={{ color: theme.textSecondary }}>
                    {new Date(order.createdAt || order.orderDate || Date.now()).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="orders-section" style={{ background: theme.bg }}>
      <div className="section-header" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
        <h2 style={{ color: theme.text }}>Orders Management</h2>
        <div className="header-actions">
          <div className="search-box" style={{ background: theme.inputBg, border: `1px solid ${theme.border}` }}>
            <Search size={18} style={{ color: theme.textSecondary }} />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ background: 'transparent', color: theme.text }}
            />
          </div>
          <button className="export-btn" style={{ background: theme.primary, color: 'white' }}>
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      <div className="orders-table-container" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
        <table className="orders-table">
          <thead>
            <tr>
              <th style={{ color: theme.textSecondary }}>Order ID</th>
              <th style={{ color: theme.textSecondary }}>Customer</th>
              <th style={{ color: theme.textSecondary }}>Items</th>
              <th style={{ color: theme.textSecondary }}>Amount</th>
              <th style={{ color: theme.textSecondary }}>Payment</th>
              <th style={{ color: theme.textSecondary }}>Status</th>
              <th style={{ color: theme.textSecondary }}>Date</th>
              <th style={{ color: theme.textSecondary }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order, index) => (
              <tr key={order._id || index} style={{ background: index % 2 === 0 ? theme.tableRowBg : theme.tableRowAltBg }}>
                <td style={{ color: theme.text }}>#{order._id?.slice(-6) || 'N/A'}</td>
                <td style={{ color: theme.text }}>{order.customerName || 'Guest'}</td>
                <td style={{ color: theme.text }}>{order.items?.length || 0}</td>
                <td style={{ color: theme.text }}>Rs {(order.totalAmount || 0).toFixed(2)}</td>
                <td style={{ color: theme.text }}>{order.paymentMethod || 'N/A'}</td>
                <td>
                  <span className={`status-badge ${order.status?.toLowerCase() || 'pending'}`}>
                    {order.status || 'Pending'}
                  </span>
                </td>
                <td style={{ color: theme.textSecondary }}>
                  {new Date(order.createdAt || order.orderDate || Date.now()).toLocaleDateString()}
                </td>
                <td>
                  <button className="action-btn" title="View Details">
                    <Eye size={16} style={{ color: theme.info }} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderCustomers = () => (
    <div className="customers-section" style={{ background: theme.bg }}>
      <div className="section-header" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
        <h2 style={{ color: theme.text }}>Customer Management</h2>
      </div>

      <div className="customers-grid">
        {customers.map((customer, index) => (
          <div key={customer._id || index} className="customer-card" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
            <div className="customer-avatar" style={{ background: getRandomColor(index) }}>
              {(customer.name || customer.username || 'C').charAt(0).toUpperCase()}
            </div>
            <div className="customer-info">
              <h4 style={{ color: theme.text }}>{customer.name || customer.username || 'Customer'}</h4>
              <p style={{ color: theme.textSecondary }}>{customer.email || 'No email'}</p>
              <p style={{ color: theme.textSecondary }}>{customer.phone || 'No phone'}</p>
            </div>
            <div className="customer-stats">
              <span style={{ color: theme.text }}>Orders: {customer.orderCount || 0}</span>
              <span style={{ color: theme.success }}>Spent: Rs {customer.totalSpent?.toFixed(2) || '0.00'}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="analytics-section" style={{ background: theme.bg }}>
      <div className="analytics-grid">
        <div className="analytics-card" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
          <h3 style={{ color: theme.text }}>Top Selling Products</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#334155' : '#e2e8f0'} />
              <XAxis type="number" tick={{ fill: theme.textSecondary }} />
              <YAxis dataKey="name" type="category" tick={{ fill: theme.textSecondary }} width={80} />
              <Tooltip 
                contentStyle={{ 
                  background: isDarkMode ? '#1e293b' : '#fff', 
                  border: 'none', 
                  borderRadius: 8 
                }} 
              />
              <Bar dataKey="sales" fill="#4f46e5" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="analytics-card" style={{ background: theme.cardBg, border: `1px solid ${theme.border}` }}>
          <h3 style={{ color: theme.text }}>Order Status Distribution</h3>
          <div className="status-distribution">
            <div className="status-item">
              <span className="status-dot" style={{ background: theme.success }}></span>
              <span style={{ color: theme.text }}>Completed</span>
              <span style={{ color: theme.textSecondary }}>{stats.completedOrders}</span>
            </div>
            <div className="status-item">
              <span className="status-dot" style={{ background: theme.warning }}></span>
              <span style={{ color: theme.text }}>Pending</span>
              <span style={{ color: theme.textSecondary }}>{stats.pendingOrders}</span>
            </div>
            <div className="status-item">
              <span className="status-dot" style={{ background: theme.danger }}></span>
              <span style={{ color: theme.text }}>Cancelled</span>
              <span style={{ color: theme.textSecondary }}>0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const getRandomColor = (index) => {
    const colors = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
    return colors[index % colors.length];
  };

  return (
    <div className="sales-management" style={{ background: theme.bg, minHeight: '100vh' }}>
      {/* Header */}
      <div className="sales-header" style={{ background: theme.cardBg, borderBottom: `1px solid ${theme.border}` }}>
        <div className="header-content">
          <div className="header-title">
            <div className="title-icon" style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}>
              <BarChart3 size={28} />
            </div>
            <div>
              <h1 style={{ color: theme.text }}>Sales Management</h1>
              <p style={{ color: theme.textSecondary }}>Track sales performance, orders, and analytics</p>
            </div>
          </div>
          <div className="header-stats">
            <div className="header-stat" style={{ background: theme.hoverBg }}>
              <TrendingUp size={18} style={{ color: theme.success }} />
              <span style={{ color: theme.text }}>+{stats.revenueGrowth.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="sales-tabs" style={{ background: theme.cardBg, borderBottom: `1px solid ${theme.border}` }}>
        <button 
          className={activeTab === 'dashboard' ? 'active' : ''} 
          onClick={() => setActiveTab('dashboard')}
          style={{ color: activeTab === 'dashboard' ? theme.text : theme.textSecondary }}
        >
          <TrendingUp size={18} /> Dashboard
        </button>
        <button 
          className={activeTab === 'orders' ? 'active' : ''} 
          onClick={() => setActiveTab('orders')}
          style={{ color: activeTab === 'orders' ? theme.text : theme.textSecondary }}
        >
          <ShoppingCart size={18} /> Orders
        </button>
        <button 
          className={activeTab === 'customers' ? 'active' : ''} 
          onClick={() => setActiveTab('customers')}
          style={{ color: activeTab === 'customers' ? theme.text : theme.textSecondary }}
        >
          <Users size={18} /> Customers
        </button>
        <button 
          className={activeTab === 'analytics' ? 'active' : ''} 
          onClick={() => setActiveTab('analytics')}
          style={{ color: activeTab === 'analytics' ? theme.text : theme.textSecondary }}
        >
          <BarChart3 size={18} /> Analytics
        </button>
      </div>

      {/* Content */}
      <div className="sales-content">
        {loading ? (
          <div className="loading-state" style={{ background: theme.cardBg }}>
            <RefreshCw size={32} className="spin" style={{ color: theme.primary }} />
            <p style={{ color: theme.textSecondary }}>Loading...</p>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && renderDashboard()}
            {activeTab === 'orders' && renderOrders()}
            {activeTab === 'customers' && renderCustomers()}
            {activeTab === 'analytics' && renderAnalytics()}
          </>
        )}
      </div>
    </div>
  );
};

export default SalesManagement;

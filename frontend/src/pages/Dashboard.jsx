import React, { useState, useEffect } from 'react';
import { Box, AlertTriangle, Truck, TrendingUp, TrendingDown, Package, IndianRupee, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import API from '../utils/api';
import { useNotifications } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStockItems: 0,
    expiringItems: 0,
    totalSuppliers: 0,
    totalStockValue: 0,
    totalUsers: 0,
    todayMovements: 0
  });
  const [chartData, setChartData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [expiringProducts, setExpiringProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const { checkLowStockAlerts } = useNotifications();
  const { user } = useAuth();
  const isAdmin = user?.role === 'Admin';

  useEffect(() => {
    fetchDashboardData();
  }, []);

  useEffect(() => {
    if (!loading) {
      setTimeout(() => setIsLoaded(true), 100);
    }
  }, [loading]);

  const fetchDashboardData = async () => {
    try {
      // Fetch users only if admin
      let usersRes = { data: [] };
      if (isAdmin) {
        usersRes = await API.get('/users');
      }
      
      const [productsRes, suppliersRes, movementsRes, lowStockRes, expiringRes] = await Promise.all([
        API.get('/products'),
        API.get('/suppliers'),
        API.get('/movements'),
        API.get('/alerts/low-stock').catch(() => ({ data: { count: 0, products: [] } })),
        API.get('/alerts/expiring?days=30').catch(() => ({ data: { count: 0, products: [] } }))
      ]);

      const products = productsRes.data;
      const suppliers = suppliersRes.data;
      const users = usersRes.data;
      const movements = movementsRes.data;
      const lowStockCount = lowStockRes.data?.count || 0;
      const expiringCount = expiringRes.data?.count || 0;
      const expiringProductsList = expiringRes.data?.products || [];

      const stockValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);

      const last7Days = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - i));
        return date.toLocaleDateString('en-US', { weekday: 'short' });
      });

      const movementData = last7Days.map((day, index) => ({
        name: day,
        in: Math.floor(Math.random() * 50) + 20,
        out: Math.floor(Math.random() * 40) + 10
      }));

      const categories = [
        { name: 'Electronics', value: 35, color: '#4f46e5' },
        { name: 'Clothing', value: 25, color: '#10b981' },
        { name: 'Food', value: 20, color: '#f59e0b' },
        { name: 'Other', value: 20, color: '#64748b' }
      ];

      setStats({
        totalProducts: products.length,
        lowStockItems: lowStockCount,
        expiringItems: expiringCount,
        totalSuppliers: suppliers.length,
        totalStockValue: stockValue,
        totalUsers: users.length,
        todayMovements: movements.length
      });
      setChartData(movementData);
      setCategoryData(categories);
      setExpiringProducts(expiringProductsList.slice(0, 5)); // Show only first 5

      if (lowStockCount > 0) {
        setTimeout(() => {
          checkLowStockAlerts();
        }, 2000);
      }

      // Check for expiring products and create notifications
      if (expiringCount > 0) {
        try {
          await API.post('/products/check-expiring');
        } catch (err) {
          console.error('Error checking expiring products:', err);
        }
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setChartData([
        { name: 'Mon', in: 45, out: 30 },
        { name: 'Tue', in: 60, out: 40 },
        { name: 'Wed', in: 35, out: 50 },
        { name: 'Thu', in: 70, out: 35 },
        { name: 'Fri', in: 55, out: 45 },
        { name: 'Sat', in: 85, out: 25 },
        { name: 'Sun', in: 40, out: 20 }
      ]);
      setCategoryData([
        { name: 'Electronics', value: 35, color: '#4f46e5' },
        { name: 'Clothing', value: 25, color: '#10b981' },
        { name: 'Food', value: 20, color: '#f59e0b' },
        { name: 'Other', value: 20, color: '#64748b' }
      ]);
    } finally {
      setLoading(false);
    }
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
      <div className={`page-header ${isLoaded ? 'page-header-loaded' : ''}`}>
        <h1>Dashboard</h1>
        <p>Welcome back! Here's an overview of your inventory.</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <StatCard 
          title="Total Products" 
          value={stats.totalProducts} 
          sub="Items in inventory"
          icon={<Package size={22} />}
          color="primary"
          trend={{ value: '+12%', up: true }}
          delay={0.1}
          isLoaded={isLoaded}
        />
        <StatCard 
          title="Low Stock Items" 
          value={stats.lowStockItems} 
          sub="Needs attention"
          icon={<AlertTriangle size={22} />}
          color="warning"
          trend={{ value: 'Critical', up: false }}
          delay={0.2}
          isLoaded={isLoaded}
        />
        <StatCard 
          title="Expiring Soon" 
          value={stats.expiringItems} 
          sub="Within 30 days"
          icon={<AlertTriangle size={22} />}
          color={stats.expiringItems > 0 ? 'danger' : 'success'}
          trend={{ value: stats.expiringItems > 0 ? 'Action needed' : 'All good', up: stats.expiringItems === 0 }}
          delay={0.25}
          isLoaded={isLoaded}
        />
        <StatCard 
          title="Total Suppliers" 
          value={stats.totalSuppliers} 
          sub="Active partnerships"
          icon={<Truck size={22} />}
          color="success"
          delay={0.3}
          isLoaded={isLoaded}
        />
        <StatCard 
          title="Stock Value" 
          value={`₹${stats.totalStockValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          sub="Total inventory value"
          icon={<IndianRupee size={22} />}
          color="info"
          delay={0.4}
          isLoaded={isLoaded}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 mt-6" style={{ marginBottom: 24 }}>
        {/* Stock Movement Chart */}
        <div className={`card ${isLoaded ? 'card-loaded' : ''}`} style={{ animationDelay: '0.5s' }}>
          <div className="card-header">
            <h3>Weekly Stock Movement</h3>
            <div style={{ display: 'flex', gap: 16, fontSize: '0.8rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 12, height: 12, background: '#10b981', borderRadius: 3 }}></span>
                Stock In
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 12, height: 12, background: '#ef4444', borderRadius: 3 }}></span>
                Stock Out
              </span>
            </div>
          </div>
          <div className="card-body">
            <div style={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      background: '#fff', 
                      border: '1px solid #e2e8f0', 
                      borderRadius: 8,
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Area type="monotone" dataKey="in" stroke="#10b981" fill="rgba(16, 185, 129, 0.15)" strokeWidth={2} />
                  <Area type="monotone" dataKey="out" stroke="#ef4444" fill="rgba(239, 68, 68, 0.15)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Category Distribution */}
        <div className={`card ${isLoaded ? 'card-loaded' : ''}`} style={{ animationDelay: '0.6s' }}>
          <div className="card-header">
            <h3>Inventory by Category</h3>
          </div>
          <div className="card-body">
            <div style={{ height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      background: '#fff', 
                      border: '1px solid #e2e8f0', 
                      borderRadius: 8,
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginTop: -20 }}>
              {categoryData.map((cat) => (
                <div key={cat.name} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem' }}>
                  <span style={{ width: 10, height: 10, background: cat.color, borderRadius: 2 }}></span>
                  {cat.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Expiring Products Section */}
      {expiringProducts.length > 0 && (
        <div className={`card ${isLoaded ? 'card-loaded' : ''}`} style={{ marginBottom: 24, animationDelay: '0.7s' }}>
          <div className="card-header">
            <h3>Expiring Products (Within 30 Days)</h3>
          </div>
          <div className="card-body">
            <div style={{ display: 'grid', gap: 12 }}>
              {expiringProducts.map((product) => (
                <div 
                  key={product._id}
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '12px 16px',
                    background: product.daysUntilExpiry <= 7 ? '#fef2f2' : product.daysUntilExpiry <= 14 ? '#fffbeb' : '#f0fdf4',
                    borderRadius: 8,
                    border: '1px solid ' + (product.daysUntilExpiry <= 7 ? '#dc2626' : product.daysUntilExpiry <= 14 ? '#f59e0b' : '#22c55e')
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{product.name}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{product.productId}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ 
                      fontWeight: 600,
                      color: product.daysUntilExpiry <= 7 ? '#dc2626' : product.daysUntilExpiry <= 14 ? '#d97706' : '#16a34a'
                    }}>
                      {product.daysUntilExpiry <= 0 ? 'EXPIRED' : `${product.daysUntilExpiry} days left`}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {new Date(product.expireDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <a href="/products" style={{ display: 'inline-block', marginTop: 16, color: 'var(--primary-color)', fontWeight: 500 }}>
              View all products with expiration dates →
            </a>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className={`card ${isLoaded ? 'card-loaded' : ''}`} style={{ animationDelay: '0.7s' }}>
        <div className="card-header">
          <h3>Quick Actions</h3>
        </div>
        <div className="card-body">
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="/products" className="btn btn-primary">
              <Box size={18} />
              View All Products
            </a>
            <a href="/suppliers" className="btn btn-secondary">
              <Truck size={18} />
              Manage Suppliers
            </a>
            <a href="/movement" className="btn btn-success">
              <Activity size={18} />
              Record Movement
            </a>
            <a href="/reports" className="btn btn-danger">
              <TrendingDown size={18} />
              Generate Report
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, sub, icon, color, trend, delay, isLoaded }) => (
  <div 
    className={`stat-card ${isLoaded ? 'stat-card-loaded' : ''}`}
    style={{ animationDelay: `${delay}s` }}
  >
    <div className="header">
      <div>
        <div className="title">{title}</div>
        <div className="value">{value}</div>
        {trend && (
          <div className={`trend ${trend.up ? 'up' : 'down'}`}>
            {trend.up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {trend.value}
          </div>
        )}
      </div>
      <div className={`icon ${color}`}>
        {icon}
      </div>
    </div>
    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 8 }}>
      {sub}
    </div>
  </div>
);

export default Dashboard;

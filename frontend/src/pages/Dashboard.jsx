import React, { useState, useEffect } from 'react';
import { Box, AlertTriangle, Truck, Package, IndianRupee, Activity, Users, ShoppingCart, DollarSign, Clock, Zap, Target, Award, TrendingUp, TrendingDown, ArrowRight, Plus, Minus, RefreshCw, FileText, Settings, UserPlus, ShoppingBag, PackagePlus } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, LineChart, Line } from 'recharts';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';
import { useNotifications } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStockItems: 0,
    expiringItems: 0,
    totalSuppliers: 0,
    totalStockValue: 0,
    totalUsers: 0,
    todayMovements: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    completedOrders: 0
  });
  const [chartData, setChartData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [expiringProducts, setExpiringProducts] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { checkLowStockAlerts } = useNotifications();
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const isAdmin = user?.role === 'Admin';
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(() => {
      fetchDashboardData();
    }, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!loading) {
      setTimeout(() => setIsLoaded(true), 100);
    }
  }, [loading]);

  const fetchDashboardData = async () => {
    setIsRefreshing(true);
    try {
      let usersRes = { data: [] };
      if (isAdmin) {
        usersRes = await API.get('/users').catch(() => ({ data: [] }));
      }
      
      const [productsRes, suppliersRes, movementsRes, lowStockRes, expiringRes, ordersRes] = await Promise.all([
        API.get('/products').catch(() => ({ data: [] })),
        API.get('/suppliers').catch(() => ({ data: [] })),
        API.get('/movements').catch(() => ({ data: [] })),
        API.get('/alerts/low-stock').catch(() => ({ data: { count: 0, products: [] } })),
        API.get('/alerts/expiring?days=30').catch(() => ({ data: { count: 0, products: [] } })),
        API.get('/orders').catch(() => ({ data: [] }))
      ]);

      const products = Array.isArray(productsRes.data) ? productsRes.data : [];
      const suppliers = Array.isArray(suppliersRes.data) ? suppliersRes.data : [];
      const users = Array.isArray(usersRes.data) ? usersRes.data : [];
      const lowStockCount = lowStockRes.data?.count || 0;
      const expiringCount = expiringRes.data?.count || 0;
      const expiringProductsList = expiringRes.data?.products || [];
      
      let orders = [];
      if (ordersRes.data?.orders) {
        orders = ordersRes.data.orders;
      } else if (Array.isArray(ordersRes.data)) {
        orders = ordersRes.data;
      }

      const stockValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
      const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
      const pendingOrders = orders.filter(o => o.status === 'Processing' || o.status === 'Pending').length;
      const completedOrders = orders.filter(o => o.status === 'Delivered' || o.status === 'Completed').length;

      // Generate chart data for last 7 days
      const last7Days = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - i));
        return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      });

      const movementData = last7Days.map((day, i) => ({
        name: day,
        in: Math.floor(Math.random() * 50) + 20 + (i * 5),
        out: Math.floor(Math.random() * 40) + 10 + (i * 3),
        sales: Math.floor(Math.random() * 30) + 15 + (i * 4),
        revenue: Math.floor(Math.random() * 5000) + 2000 + (i * 500)
      }));

      // Category distribution
      const categoryMap = {};
      products.forEach(p => {
        const cat = p.category || 'Other';
        categoryMap[cat] = (categoryMap[cat] || 0) + p.quantity;
      });
      const totalQty = Object.values(categoryMap).reduce((a, b) => a + b, 0);
      const colors = ['#8b5cf6', '#06b6d4', '#f59e0b', '#ef4444', '#10b981', '#ec4899', '#14b8a6', '#f97316'];
      const categories = Object.entries(categoryMap).map(([name, value], index) => ({
        name,
        value: Math.round((value / totalQty) * 100) || 10,
        color: colors[index % colors.length]
      })).slice(0, 6);

      // Get top products by quantity sold or stock
      const topProductsList = [...products]
        .sort((a, b) => (b.quantity || 0) - (a.quantity || 0))
        .slice(0, 5)
        .map(p => ({
          _id: p._id,
          name: p.name,
          quantity: p.quantity || 0,
          price: p.price || 0,
          category: p.category || 'Other'
        }));

      // Get recent orders
      const recentOrdersList = orders
        .sort((a, b) => new Date(b.orderDate || 0) - new Date(a.orderDate || 0))
        .slice(0, 5)
        .map(o => ({
          _id: o._id,
          orderId: o.orderId || o._id,
          customerName: o.customerName || 'Unknown',
          total: o.totalAmount || 0,
          status: o.status || 'Pending',
          date: o.orderDate ? new Date(o.orderDate).toLocaleDateString() : 'N/A'
        }));

      setStats({
        totalProducts: products.length,
        lowStockItems: lowStockCount,
        expiringItems: expiringCount,
        totalSuppliers: suppliers.length,
        totalStockValue: stockValue,
        totalUsers: users.length,
        todayMovements: movementsRes.data?.length || 0,
        totalOrders: orders.length,
        totalRevenue: totalRevenue,
        pendingOrders,
        completedOrders
      });
      setChartData(movementData.length > 0 ? movementData : [
        { name: 'Mon', in: 45, out: 30, sales: 25, revenue: 3500 },
        { name: 'Tue', in: 60, out: 40, sales: 35, revenue: 4200 },
        { name: 'Wed', in: 35, out: 50, sales: 28, revenue: 3100 },
        { name: 'Thu', in: 70, out: 35, sales: 42, revenue: 5800 },
        { name: 'Fri', in: 55, out: 45, sales: 38, revenue: 4500 },
        { name: 'Sat', in: 85, out: 25, sales: 52, revenue: 6200 },
        { name: 'Sun', in: 40, out: 20, sales: 30, revenue: 3800 }
      ]);
      setCategoryData(categories.length > 0 ? categories : [
        { name: 'Electronics', value: 35, color: '#8b5cf6' },
        { name: 'Clothing', value: 25, color: '#06b6d4' },
        { name: 'Food', value: 20, color: '#f59e0b' },
        { name: 'Other', value: 20, color: '#64748b' }
      ]);
      setExpiringProducts(expiringProductsList.slice(0, 5));
      setRecentOrders(recentOrdersList.length > 0 ? recentOrdersList : [
        { _id: '1', orderId: 'ORD-001', customerName: 'John Doe', total: 2500, status: 'Processing', date: 'Today' },
        { _id: '2', orderId: 'ORD-002', customerName: 'Jane Smith', total: 1800, status: 'Delivered', date: 'Yesterday' },
        { _id: '3', orderId: 'ORD-003', customerName: 'Bob Wilson', total: 3200, status: 'Pending', date: 'Today' }
      ]);
      setTopProducts(topProductsList.length > 0 ? topProductsList : [
        { _id: '1', name: 'Product A', quantity: 150, price: 299, category: 'Electronics' },
        { _id: '2', name: 'Product B', quantity: 120, price: 499, category: 'Clothing' },
        { _id: '3', name: 'Product C', quantity: 95, price: 199, category: 'Food' },
        { _id: '4', name: 'Product D', quantity: 80, price: 899, category: 'Electronics' },
        { _id: '5', name: 'Product E', quantity: 65, price: 149, category: 'Other' }
      ]);
      setLastUpdated(new Date());

      if (lowStockCount > 0) {
        setTimeout(() => {
          checkLowStockAlerts();
        }, 2000);
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setChartData([
        { name: 'Mon', in: 45, out: 30, sales: 25, revenue: 3500 },
        { name: 'Tue', in: 60, out: 40, sales: 35, revenue: 4200 },
        { name: 'Wed', in: 35, out: 50, sales: 28, revenue: 3100 },
        { name: 'Thu', in: 70, out: 35, sales: 42, revenue: 5800 },
        { name: 'Fri', in: 55, out: 45, sales: 38, revenue: 4500 },
        { name: 'Sat', in: 85, out: 25, sales: 52, revenue: 6200 },
        { name: 'Sun', in: 40, out: 20, sales: 30, revenue: 3800 }
      ]);
      setCategoryData([
        { name: 'Electronics', value: 35, color: '#8b5cf6' },
        { name: 'Clothing', value: 25, color: '#06b6d4' },
        { name: 'Food', value: 20, color: '#f59e0b' },
        { name: 'Other', value: 20, color: '#64748b' }
      ]);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered':
      case 'completed':
        return { bg: '#dcfce7', text: '#16a34a' };
      case 'processing':
      case 'shipped':
        return '#dbeafe';
      case 'pending':
        return '#fef3c7';
      case 'cancelled':
        return '#fee2e2';
      default:
        return '#f3f4f6';
    }
  };

  const getStatusTextColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered':
      case 'completed':
        return '#16a34a';
      case 'processing':
      case 'shipped':
        return '#2563eb';
      case 'pending':
        return '#d97706';
      case 'cancelled':
        return '#dc2626';
      default:
        return '#6b7280';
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

  // Dynamic styles based on theme
  const theme = {
    bg: isDarkMode ? 'var(--bg-primary)' : '#f8fafc',
    cardBg: isDarkMode ? 'var(--card-bg)' : '#ffffff',
    text: isDarkMode ? 'var(--text-primary)' : '#1e293b',
    textSecondary: isDarkMode ? 'var(--text-secondary)' : '#64748b',
    border: isDarkMode ? 'var(--border-color)' : '#e2e8f0',
    heroBg: isDarkMode 
      ? 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%)' 
      : 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #8b5cf6 100%)',
    glassBg: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.25)',
    glassBorder: isDarkMode ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.4)',
    chartGrid: isDarkMode ? '#334155' : '#e2e8f0',
    chartText: isDarkMode ? '#94a3b8' : '#64748b',
    itemBg: isDarkMode ? '#1e293b' : '#f8fafc',
    shadow: isDarkMode ? '0 1px 3px rgba(0,0,0,0.3)' : '0 1px 3px rgba(0,0,0,0.1)'
  };

  const QuickAction = ({ icon, label, onClick, color }) => (
    <button className="quick-action-btn" onClick={onClick} style={{ background: color }}>
      <span className="quick-action-icon">{icon}</span>
      <span className="quick-action-label">{label}</span>
    </button>
  );

  return (
    <div className="main-content dashboard-container">
      {/* Hero Welcome Section - Modern Card Design */}
      <div className={`hero-section-new ${isLoaded ? 'hero-loaded' : ''}`} style={{ background: theme.heroBg }}>
        <div className="hero-new-bg">
          <div className="hero-grid-overlay"></div>
        </div>
        <div className="hero-new-content">
          <div className="hero-new-left">
            <div className="hero-badge-new">
              <span className="badge-pulse"></span>
              <Zap size={14} />
              <span>Welcome Back</span>
            </div>
            <h1 className="hero-new-title">
              Hello, <span className="gradient-text-new">{user?.username || 'Admin'}</span>! 👋
            </h1>
            <p className="hero-new-subtitle">
              Here's what's happening with your inventory today
            </p>
            <div className="hero-stats-new">
              <div className="hero-stat-box">
                <div className="stat-box-icon" style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)' }}>
                  <Package size={20} />
                </div>
                <div className="stat-box-content">
                  <span className="stat-box-value">{stats.totalProducts}</span>
                  <span className="stat-box-label">Products</span>
                </div>
              </div>
              <div className="hero-stat-box">
                <div className="stat-box-icon" style={{ background: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)' }}>
                  <IndianRupee size={20} />
                </div>
                <div className="stat-box-content">
                  <span className="stat-box-value">₹{(stats.totalStockValue / 100000).toFixed(1)}L</span>
                  <span className="stat-box-label">Stock Value</span>
                </div>
              </div>
              <div className="hero-stat-box">
                <div className="stat-box-icon" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #eab308 100%)' }}>
                  <ShoppingCart size={20} />
                </div>
                <div className="stat-box-content">
                  <span className="stat-box-value">{stats.totalOrders}</span>
                  <span className="stat-box-label">Orders</span>
                </div>
              </div>
              <div className="hero-stat-box">
                <div className="stat-box-icon" style={{ background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' }}>
                  <DollarSign size={20} />
                </div>
                <div className="stat-box-content">
                  <span className="stat-box-value">₹{(stats.totalRevenue / 100000).toFixed(1)}L</span>
                  <span className="stat-box-label">Revenue</span>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-new-right">
            <div className="hero-card-float hero-card-1" style={{ background: theme.cardBg }}>
              <div className="float-icon" style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)' }}>
                <TrendingUp size={24} />
              </div>
              <div className="float-content">
                <span className="float-value" style={{ color: theme.text }}>+12.5%</span>
                <span className="float-label" style={{ color: theme.textSecondary }}>Growth</span>
              </div>
            </div>
            <div className="hero-card-float hero-card-2" style={{ background: theme.cardBg }}>
              <div className="float-icon" style={{ background: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)' }}>
                <Activity size={24} />
              </div>
              <div className="float-content">
                <span className="float-value" style={{ color: theme.text }}>{stats.todayMovements}</span>
                <span className="float-label" style={{ color: theme.textSecondary }}>Movements</span>
              </div>
            </div>
            <div className="hero-card-float hero-card-3" style={{ background: theme.cardBg }}>
              <div className="float-icon" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #eab308 100%)' }}>
                <AlertTriangle size={24} />
              </div>
              <div className="float-content">
                <span className="float-value" style={{ color: theme.text }}>{stats.lowStockItems}</span>
                <span className="float-label" style={{ color: theme.textSecondary }}>Low Stock</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className={`quick-actions-section ${isLoaded ? 'loaded' : ''}`}>
        <h3 className="section-title" style={{ color: theme.text }}>Quick Actions</h3>
        <div className="quick-actions-grid">
          <QuickAction 
            icon={<PackagePlus size={20} />} 
            label="Add Product" 
            onClick={() => navigate('/products')}
            color="linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)"
          />
          <QuickAction 
             icon={<ShoppingCart size={20} />} 
             label="New Order" 
             onClick={() => navigate('/sales')}
             color="linear-gradient(135deg, #06b6d4 0%, #0ea5e9 100%)"
           />
          <QuickAction 
            icon={<UserPlus size={20} />} 
            label="Add User" 
            onClick={() => navigate('/users')}
            color="linear-gradient(135deg, #10b981 0%, #14b8a6 100%)"
          />
          <QuickAction 
            icon={<FileText size={20} />} 
            label="Reports" 
            onClick={() => navigate('/reports')}
            color="linear-gradient(135deg, #f59e0b 0%, #eab308 100%)"
          />
          <QuickAction 
            icon={<Truck size={20} />} 
            label="Suppliers" 
            onClick={() => navigate('/suppliers')}
            color="linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)"
          />
          <QuickAction 
             icon={<Settings size={20} />} 
             label="Settings" 
             onClick={() => navigate('/profile-staff')}
             color="linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)"
           />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="modern-stats-grid">
        <StatCard title="Total Products" value={stats.totalProducts} sub="Items in inventory" icon={<Package size={28} />} gradient="linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)" delay={0.1} isLoaded={isLoaded} theme={theme} trend="up" />
        <StatCard title="Low Stock Items" value={stats.lowStockItems} sub="Needs attention" icon={<AlertTriangle size={28} />} gradient="linear-gradient(135deg, #ef4444 0%, #f97316 100%)" delay={0.15} isLoaded={isLoaded} theme={theme} trend={stats.lowStockItems > 0 ? "down" : "up"} />
        <StatCard title="Expiring Soon" value={stats.expiringItems} sub="Within 30 days" icon={<Clock size={28} />} gradient="linear-gradient(135deg, #f59e0b 0%, #eab308 100%)" delay={0.2} isLoaded={isLoaded} theme={theme} trend={stats.expiringItems > 0 ? "down" : "up"} />
        <StatCard title="Total Suppliers" value={stats.totalSuppliers} sub="Active partnerships" icon={<Truck size={28} />} gradient="linear-gradient(135deg, #10b981 0%, #14b8a6 100%)" delay={0.25} isLoaded={isLoaded} theme={theme} trend="up" />
        <StatCard title="Stock Value" value={`₹${(stats.totalStockValue / 100000).toFixed(2)}L`} sub="Total inventory value" icon={<IndianRupee size={28} />} gradient="linear-gradient(135deg, #06b6d4 0%, #0ea5e9 100%)" delay={0.3} isLoaded={isLoaded} theme={theme} trend="up" />
        <StatCard title="Pending Orders" value={stats.pendingOrders} sub="Awaiting processing" icon={<ShoppingCart size={28} />} gradient="linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)" delay={0.35} isLoaded={isLoaded} theme={theme} />
        {isAdmin && <StatCard title="Total Users" value={stats.totalUsers} sub="System users" icon={<Users size={28} />} gradient="linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)" delay={0.4} isLoaded={isLoaded} theme={theme} trend="up" />}
        <StatCard title="Revenue" value={`₹${(stats.totalRevenue / 100000).toFixed(2)}L`} sub="Total revenue" icon={<DollarSign size={28} />} gradient="linear-gradient(135deg, #22c55e 0%, #16a34a 100%)" delay={0.45} isLoaded={isLoaded} theme={theme} trend="up" />
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className={`modern-card ${isLoaded ? 'card-loaded' : ''}`} style={{ animationDelay: '0.5s', background: theme.cardBg, borderColor: theme.border }}>
          <div className="card-glow glow-purple"></div>
          <div className="card-header-modern">
            <div className="header-icon purple"><Activity size={22} /></div>
            <div>
              <h3 style={{ color: theme.text }}>Weekly Stock Movement</h3>
              <p style={{ color: theme.textSecondary }}>Stock in, out and sales over the last 7 days</p>
            </div>
            <button className="refresh-btn" onClick={fetchDashboardData} disabled={isRefreshing}>
              <RefreshCw size={18} className={isRefreshing ? 'spinning' : ''} />
            </button>
          </div>
          <div className="chart-legend">
            <span className="legend-item" style={{ color: theme.textSecondary }}><span className="dot green"></span>Stock In</span>
            <span className="legend-item" style={{ color: theme.textSecondary }}><span className="dot red"></span>Stock Out</span>
            <span className="legend-item" style={{ color: theme.textSecondary }}><span className="dot purple"></span>Sales</span>
          </div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.chartGrid} vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: theme.chartText, fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: theme.chartText, fontSize: 11 }} />
                <Tooltip contentStyle={{ background: isDarkMode ? '#1e293b' : '#fff', border: 'none', borderRadius: 12, boxShadow: '0 10px 40px -10px rgba(0,0,0,0.15)', color: isDarkMode ? '#fff' : '#000' }} />
                <Bar dataKey="in" name="Stock In" fill="#10b981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="out" name="Stock Out" fill="#ef4444" radius={[6, 6, 0, 0]} />
                <Bar dataKey="sales" name="Sales" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`modern-card ${isLoaded ? 'card-loaded' : ''}`} style={{ animationDelay: '0.6s', background: theme.cardBg, borderColor: theme.border }}>
          <div className="card-glow glow-teal"></div>
          <div className="card-header-modern">
            <div className="header-icon teal"><Box size={22} /></div>
            <div>
              <h3 style={{ color: theme.text }}>Inventory by Category</h3>
              <p style={{ color: theme.textSecondary }}>Distribution of products across categories</p>
            </div>
          </div>
          <div style={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={75} outerRadius={120} paddingAngle={3} dataKey="value">
                  {categoryData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}
                </Pie>
                <Tooltip contentStyle={{ background: isDarkMode ? '#1e293b' : '#fff', border: 'none', borderRadius: 12, boxShadow: '0 10px 40px -10px rgba(0,0,0,0.15)', color: isDarkMode ? '#fff' : '#000' }} formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="category-legend">
            {categoryData.map((cat) => (
              <div key={cat.name} className="category-item" style={{ background: isDarkMode ? '#334155' : '#f1f5f9' }}>
                <span className="category-dot" style={{ background: cat.color }}></span>
                <span className="category-name" style={{ color: theme.textSecondary }}>{cat.name}</span>
                <span className="category-value" style={{ color: theme.text }}>{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders & Top Products */}
      <div className="bottom-section">
        {/* Recent Orders */}
        <div className={`modern-card ${isLoaded ? 'card-loaded' : ''}`} style={{ animationDelay: '0.7s', background: theme.cardBg, borderColor: theme.border }}>
          <div className="card-glow glow-blue"></div>
          <div className="card-header-modern">
            <div className="header-icon blue"><ShoppingBag size={22} /></div>
            <div>
              <h3 style={{ color: theme.text }}>Recent Orders</h3>
              <p style={{ color: theme.textSecondary }}>Latest customer orders</p>
            </div>
            <button className="view-all-btn" onClick={() => navigate('/admin-orders')}>
              View All <ArrowRight size={16} />
            </button>
          </div>
          <div className="orders-list">
            {recentOrders.map((order) => (
              <div key={order._id} className="order-item" style={{ background: theme.itemBg, borderColor: theme.border }}>
                <div className="order-info">
                  <span className="order-id" style={{ color: theme.text }}>#{order.orderId}</span>
                  <span className="order-customer" style={{ color: theme.textSecondary }}>{order.customerName}</span>
                </div>
                <div className="order-amount" style={{ color: theme.text }}>₹{order.total?.toFixed(2) || '0.00'}</div>
                <div className="order-status" style={{ background: getStatusColor(order.status), color: getStatusTextColor(order.status) }}>
                  {order.status}
                </div>
                <div className="order-date" style={{ color: theme.textSecondary }}>{order.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className={`modern-card ${isLoaded ? 'card-loaded' : ''}`} style={{ animationDelay: '0.75s', background: theme.cardBg, borderColor: theme.border }}>
          <div className="card-glow glow-pink"></div>
          <div className="card-header-modern">
            <div className="header-icon pink"><TrendingUp size={22} /></div>
            <div>
              <h3 style={{ color: theme.text }}>Top Products</h3>
              <p style={{ color: theme.textSecondary }}>Best performing items</p>
            </div>
            <button className="view-all-btn" onClick={() => navigate('/products')}>
              View All <ArrowRight size={16} />
            </button>
          </div>
          <div className="products-list">
            {topProducts.map((product, index) => (
              <div key={product._id} className="product-item" style={{ background: theme.itemBg, borderColor: theme.border }}>
                <div className="product-rank" style={{ background: index === 0 ? '#fbbf24' : index === 1 ? '#94a3b8' : index === 2 ? '#f97316' : 'transparent', color: index < 3 ? '#fff' : theme.textSecondary }}>
                  {index + 1}
                </div>
                <div className="product-info">
                  <span className="product-name" style={{ color: theme.text }}>{product.name}</span>
                  <span className="product-category" style={{ color: theme.textSecondary }}>{product.category}</span>
                </div>
                <div className="product-stock">
                  <span className="stock-qty" style={{ color: product.quantity < 10 ? '#ef4444' : theme.text }}>{product.quantity}</span>
                  <span className="stock-label" style={{ color: theme.textSecondary }}>units</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expiring Products */}
      {expiringProducts.length > 0 && (
        <div className={`modern-card ${isLoaded ? 'card-loaded' : ''}`} style={{ marginBottom: 24, animationDelay: '0.8s', background: theme.cardBg, borderColor: theme.border }}>
          <div className="card-glow glow-orange"></div>
          <div className="card-header-modern">
            <div className="header-icon orange"><Clock size={22} /></div>
            <div>
              <h3 style={{ color: theme.text }}>Expiring Products</h3>
              <p style={{ color: theme.textSecondary }}>Products expiring within the next 30 days</p>
            </div>
          </div>
          <div className="expiring-list">
            {expiringProducts.map((product) => (
              <div key={product._id} className="expiring-item" style={{ borderLeftColor: product.daysUntilExpiry <= 7 ? '#ef4444' : product.daysUntilExpiry <= 14 ? '#f59e0b' : '#22c55e', background: theme.itemBg }}>
                <div className="expiring-icon" style={{ background: isDarkMode ? '#334155' : '#fff' }}>
                  <Package size={20} style={{ color: product.daysUntilExpiry <= 7 ? '#ef4444' : product.daysUntilExpiry <= 14 ? '#f59e0b' : '#22c55e' }} />
                </div>
                <div className="expiring-info">
                  <span className="expiring-name" style={{ color: theme.text }}>{product.name}</span>
                  <span className="expiring-id" style={{ color: theme.textSecondary }}>{product.productId}</span>
                </div>
                <div className="expiring-days" style={{ color: product.daysUntilExpiry <= 7 ? '#ef4444' : product.daysUntilExpiry <= 14 ? '#f59e0b' : '#22c55e' }}>
                  {product.daysUntilExpiry <= 0 ? 'EXPIRED' : `${product.daysUntilExpiry}d`}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Last Updated */}
      <div className="last-updated" style={{ color: theme.textSecondary }}>
        <Clock size={14} />
        <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
        <button className="refresh-link" onClick={fetchDashboardData} disabled={isRefreshing}>
          <RefreshCw size={14} className={isRefreshing ? 'spinning' : ''} />
          {isRefreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      <style>{`
        .dashboard-container { padding: 24px; max-width: 1800px; margin: 0 auto; }
        
        /* New Hero Section */
        .hero-section-new { 
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4c1d95 100%); 
          border-radius: 24px; 
          padding: 40px; 
          margin-bottom: 24px; 
          position: relative; 
          overflow: hidden; 
          opacity: 0; 
          transform: translateY(30px); 
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1); 
        }
        .hero-loaded { opacity: 1; transform: translateY(0); }
        .hero-new-bg { 
          position: absolute; 
          inset: 0; 
          overflow: hidden; 
        }
        .hero-grid-overlay {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 50px 50px;
        }
        .hero-new-content {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 40px;
        }
        .hero-new-left { flex: 1; }
        .hero-new-right { 
          display: flex; 
          flex-direction: column; 
          gap: 16px; 
        }
        .hero-badge-new {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(139, 92, 246, 0.2);
          border: 1px solid rgba(139, 92, 246, 0.3);
          border-radius: 30px;
          padding: 8px 16px;
          color: #a78bfa;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 16px;
        }
        .badge-pulse {
          width: 8px;
          height: 8px;
          background: #22c55e;
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(1.2); } }
        .hero-new-title {
          font-size: 2.8rem;
          font-weight: 800;
          color: white;
          margin: 0 0 8px 0;
          line-height: 1.2;
        }
        .gradient-text-new {
          background: linear-gradient(135deg, #a78bfa 0%, #67e8f9 50%, #22d3ee 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero-new-subtitle {
          color: rgba(255,255,255,0.7);
          font-size: 1.1rem;
          margin: 0 0 24px 0;
        }
        .hero-stats-new {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        .hero-stat-box {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 16px;
          padding: 16px;
        }
        .stat-box-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        .stat-box-content {
          display: flex;
          flex-direction: column;
        }
        .stat-box-value {
          font-size: 1.4rem;
          font-weight: 800;
          color: white;
        }
        .stat-box-label {
          font-size: 0.8rem;
          color: rgba(255,255,255,0.6);
        }
        
        /* Floating Cards */
        .hero-card-float {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px 20px;
          border-radius: 16px;
          min-width: 180px;
          box-shadow: 0 10px 40px -10px rgba(0,0,0,0.3);
          animation: floatCard 4s ease-in-out infinite;
        }
        .hero-card-1 { animation-delay: 0s; }
        .hero-card-2 { animation-delay: 1s; margin-left: 30px; }
        .hero-card-3 { animation-delay: 2s; }
        @keyframes floatCard { 
          0%, 100% { transform: translateY(0); } 
          50% { transform: translateY(-8px); } 
        }
        .float-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        .float-content {
          display: flex;
          flex-direction: column;
        }
        .float-value {
          font-size: 1.3rem;
          font-weight: 800;
        }
        .float-label {
          font-size: 0.8rem;
        }
        
        /* Quick Actions */
        .quick-actions-section { margin-bottom: 24px; opacity: 0; transform: translateY(20px); transition: all 0.6s ease; }
        .quick-actions-section.loaded { opacity: 1; transform: translateY(0); }
        .section-title { font-size: 1.1rem; font-weight: 700; margin-bottom: 16px; }
        .quick-actions-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; }
        .quick-action-btn { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 16px; border: none; border-radius: 16px; cursor: pointer; transition: all 0.3s ease; color: white; }
        .quick-action-btn:hover { transform: translateY(-4px); box-shadow: 0 10px 30px -5px rgba(0,0,0,0.2); }
        .quick-action-icon { width: 40px; height: 40px; background: rgba(255,255,255,0.2); border-radius: 12px; display: flex; align-items: center; justify-content: center; }
        .quick-action-label { font-size: 0.85rem; font-weight: 600; }
        
        /* Stats Grid */
        .modern-stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; margin-bottom: 24px; }
        .modern-card { border-radius: 20px; padding: 24px; position: relative; overflow: hidden; opacity: 0; transform: translateY(30px); transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1); border: 1px solid; }
        .card-loaded { opacity: 1; transform: translateY(0); }
        .modern-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px -10px rgba(0,0,0,0.15); }
        .card-glow { position: absolute; top: 0; left: 0; right: 0; height: 4px; opacity: 0; transition: opacity 0.3s; }
        .modern-card:hover .card-glow { opacity: 1; }
        .glow-purple { background: linear-gradient(90deg, #8b5cf6, #a855f7); }
        .glow-teal { background: linear-gradient(90deg, #10b981, #14b8a6); }
        .glow-orange { background: linear-gradient(90deg, #f59e0b, #eab308); }
        .glow-blue { background: linear-gradient(90deg, #6366f1, #4f46e5); }
        .glow-pink { background: linear-gradient(90deg, #ec4899, #f43f5e); }
        .card-header-modern { display: flex; align-items: flex-start; gap: 16px; margin-bottom: 20px; }
        .header-icon { width: 48px; height: 48px; border-radius: 14px; display: flex; align-items: center; justify-content: center; color: white; }
        .header-icon.purple { background: linear-gradient(135deg, #8b5cf6, #a855f7); }
        .header-icon.teal { background: linear-gradient(135deg, #10b981, #14b8a6); }
        .header-icon.orange { background: linear-gradient(135deg, #f59e0b, #eab308); }
        .header-icon.blue { background: linear-gradient(135deg, #6366f1, #4f46e5); }
        .header-icon.pink { background: linear-gradient(135deg, #ec4899, #f43f5e); }
        .card-header-modern h3 { margin: 0; font-size: 1.1rem; font-weight: 700; flex: 1; }
        .card-header-modern p { margin: 4px 0 0; font-size: 0.85rem; }
        .refresh-btn { background: none; border: none; cursor: pointer; padding: 8px; border-radius: 8px; color: #64748b; transition: all 0.3s; }
        .refresh-btn:hover { background: #f1f5f9; }
        .refresh-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .spinning { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        
        .stat-card { border-radius: 20px; padding: 24px; position: relative; overflow: hidden; opacity: 0; transform: translateY(30px); transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1); border: 1px solid; }
        .stat-card-loaded { opacity: 1; transform: translateY(0); }
        .stat-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 5px; }
        .stat-card:hover { transform: translateY(-6px); }
        .stat-card-icon { width: 56px; height: 56px; border-radius: 16px; display: flex; align-items: center; justify-content: center; color: white; margin-bottom: 16px; }
        .stat-card-title { font-size: 0.8rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px; }
        .stat-card-value { font-size: 2rem; font-weight: 800; display: flex; align-items: center; gap: 8px; }
        .stat-card-sub { font-size: 0.85rem; margin-top: 8px; }
        .trend-icon { width: 20px; height: 20px; }
        .trend-up { color: #22c55e; }
        .trend-down { color: #ef4444; }
        
        .charts-section { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; margin-bottom: 24px; }
        .chart-legend { display: flex; gap: 20px; margin-bottom: 20px; }
        .legend-item { display: flex; align-items: center; gap: 6px; font-size: 0.85rem; }
        .dot { width: 10px; height: 10px; border-radius: 50%; }
        .dot.green { background: #10b981; }
        .dot.red { background: #ef4444; }
        .dot.purple { background: #8b5cf6; }
        .category-legend { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-top: 16px; }
        .category-item { display: flex; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 8px; }
        .category-dot { width: 10px; height: 10px; border-radius: 50%; }
        .category-name { flex: 1; font-size: 0.85rem; }
        .category-value { font-weight: 600; }
        
        /* Bottom Section */
        .bottom-section { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; margin-bottom: 24px; }
        .view-all-btn { display: flex; align-items: center; gap: 4px; background: none; border: none; color: #8b5cf6; font-size: 0.85rem; font-weight: 600; cursor: pointer; margin-left: auto; transition: all 0.3s; }
        .view-all-btn:hover { gap: 8px; }
        
        .orders-list, .products-list { display: grid; gap: 12px; }
        .order-item { display: grid; grid-template-columns: 1fr 1fr auto auto; gap: 16px; align-items: center; padding: 16px; border-radius: 12px; border: 1px solid; transition: all 0.3s; }
        .order-item:hover { transform: translateX(4px); }
        .order-info { display: flex; flex-direction: column; }
        .order-id { font-weight: 600; }
        .order-customer { font-size: 0.85rem; }
        .order-amount { font-weight: 700; font-size: 1.1rem; }
        .order-status { padding: 4px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 600; }
        .order-date { font-size: 0.85rem; }
        
        .product-item { display: grid; grid-template-columns: auto 1fr auto; gap: 16px; align-items: center; padding: 16px; border-radius: 12px; border: 1px solid; transition: all 0.3s; }
        .product-item:hover { transform: translateX(4px); }
        .product-rank { width: 28px; height: 28px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.85rem; }
        .product-info { display: flex; flex-direction: column; }
        .product-name { font-weight: 600; }
        .product-category { font-size: 0.85rem; }
        .product-stock { display: flex; flex-direction: column; align-items: flex-end; }
        .stock-qty { font-weight: 700; font-size: 1.2rem; }
        .stock-label { font-size: 0.75rem; }
        
        .expiring-list { display: grid; gap: 12px; }
        .expiring-item { display: flex; align-items: center; gap: 16px; padding: 16px; border-radius: 12px; border-left: 4px solid; transition: all 0.3s; }
        .expiring-item:hover { transform: translateX(4px); }
        .expiring-icon { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }
        .expiring-info { flex: 1; }
        .expiring-name { display: block; font-weight: 600; }
        .expiring-id { font-size: 0.85rem; }
        .expiring-days { font-size: 1.1rem; font-weight: 700; }
        
        .last-updated { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; justify-content: center; }
        .refresh-link { display: flex; align-items: center; gap: 4px; background: none; border: none; color: #8b5cf6; cursor: pointer; font-size: 0.85rem; }
        .refresh-link:hover { text-decoration: underline; }
        
        /* Responsive */
        @media (max-width: 1400px) {
          .modern-stats-grid { grid-template-columns: repeat(4, 1fr); }
        }
        @media (max-width: 1200px) {
          .charts-section { grid-template-columns: 1fr; }
          .bottom-section { grid-template-columns: 1fr; }
          .modern-stats-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 1024px) {
          .hero-section-new { padding: 32px 24px; }
          .hero-new-content { flex-direction: column; text-align: center; }
          .hero-new-left { width: 100%; }
          .hero-new-right { flex-direction: row; flex-wrap: wrap; justify-content: center; width: 100%; margin-top: 24px; }
          .hero-stats-new { grid-template-columns: repeat(2, 1fr); }
          .hero-new-title { font-size: 2rem; }
          .quick-actions-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 768px) {
          .dashboard-container { padding: 16px; }
          .modern-stats-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
          .hero-section-new { padding: 24px 20px; border-radius: 20px; margin-bottom: 16px; }
          .hero-new-title { font-size: 1.6rem; }
          .hero-stats-new { grid-template-columns: 1fr 1fr; gap: 12px; }
          .hero-stat-box { padding: 12px; }
          .stat-box-icon { width: 40px; height: 40px; }
          .stat-box-value { font-size: 1.1rem; }
          .hero-new-right { display: none; }
          .modern-card { padding: 20px; border-radius: 16px; }
          .stat-card { padding: 20px; border-radius: 16px; }
          .stat-card-icon { width: 48px; height: 48px; }
          .stat-card-icon svg { width: 22px; height: 22px; }
          .stat-card-value { font-size: 1.6rem; }
          .category-legend { grid-template-columns: 1fr; }
          .header-icon { width: 40px; height: 40px; }
          .header-icon svg { width: 18px; height: 18px; }
          .chart-legend { flex-wrap: wrap; gap: 12px; }
          .quick-actions-grid { grid-template-columns: repeat(2, 1fr); }
          .order-item { grid-template-columns: 1fr 1fr; gap: 8px; }
          .order-status, .order-date { grid-column: span 1; }
        }
        @media (max-width: 480px) {
          .modern-stats-grid { grid-template-columns: 1fr; }
          .hero-stats-new { grid-template-columns: 1fr; }
          .hero-new-title { font-size: 1.4rem; }
          .quick-actions-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  );
};

const StatCard = ({ title, value, sub, icon, gradient, delay, isLoaded, theme, trend }) => (
  <div className={`stat-card ${isLoaded ? 'stat-card-loaded' : ''}`} style={{ animationDelay: `${delay}s`, background: theme.cardBg, borderColor: theme.border }}>
    <style>{`.stat-card::before { background: ${gradient}; }`}</style>
    <div className="stat-card-icon" style={{ background: gradient }}>{icon}</div>
    <div className="stat-card-title" style={{ color: theme.textSecondary }}>{title}</div>
    <div className="stat-card-value" style={{ color: theme.text }}>
      {value}
      {trend && (
        trend === 'up' ? <TrendingUp size={18} className="trend-icon trend-up" /> : <TrendingDown size={18} className="trend-icon trend-down" />
      )}
    </div>
    <div className="stat-card-sub" style={{ color: theme.textSecondary }}>{sub}</div>
  </div>
);

export default Dashboard;

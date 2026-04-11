import React, { useState, useEffect, useMemo } from 'react';
import { 
  Package, ShoppingCart, Truck, Clock, CheckCircle, AlertTriangle, 
  Plus, Search, RefreshCw, X, Eye, FilePlus, Printer, ArrowRight,
  DollarSign, PackageCheck, BarChart2, FileText, TrendingUp, Users,
  ArrowUpRight, ArrowDownRight, Target
} from 'lucide-react';
import {
  AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './PurchaseManagement.css';

const PurchaseManagement = () => {
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [orders, setOrders] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    supplierId: '',
    supplierName: '',
    supplierDetails: null,
    expectedDeliveryDate: '',
    notes: '',
    items: [],
    discountPercent: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [ordersRes, suppliersRes, productsRes] = await Promise.all([
        API.get('/purchase-orders').catch(() => ({ data: [] })),
        API.get('/suppliers').catch(() => ({ data: [] })),
        API.get('/products').catch(() => ({ data: [] }))
      ]);
      setOrders(Array.isArray(ordersRes.data) ? ordersRes.data : ordersRes.data?.orders || []);
      setSuppliers(Array.isArray(suppliersRes.data) ? suppliersRes.data : suppliersRes.data?.suppliers || []);
      setProducts(Array.isArray(productsRes.data) ? productsRes.data : productsRes.data?.products || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const confirmedOrders = orders.filter(o => o.status === 'Confirmed').length;
    const shippedOrders = orders.filter(o => o.status === 'Shipped').length;
    const receivedOrders = orders.filter(o => o.status === 'Received').length;
    const cancelledOrders = orders.filter(o => o.status === 'Cancelled').length;
    
    const totalValue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const paidValue = orders.reduce((sum, o) => sum + (o.paidAmount || 0), 0);
    const pendingValue = orders.filter(o => o.status !== 'Received' && o.status !== 'Cancelled').reduce((sum, o) => sum + (o.balanceAmount || 0), 0);

    const monthlyData = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const month = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthOrders = orders.filter(o => {
        const orderDate = new Date(o.createdDate);
        return orderDate.getMonth() === month.getMonth() && orderDate.getFullYear() === month.getFullYear();
      });
      monthlyData.push({
        name: month.toLocaleString('default', { month: 'short' }),
        value: monthOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0),
        orders: monthOrders.length
      });
    }

    const statusData = [
      { name: 'Pending', value: pendingOrders, color: '#f59e0b' },
      { name: 'Confirmed', value: confirmedOrders, color: '#3b82f6' },
      { name: 'Shipped', value: shippedOrders, color: '#8b5cf6' },
      { name: 'Received', value: receivedOrders, color: '#10b981' },
      { name: 'Cancelled', value: cancelledOrders, color: '#ef4444' }
    ].filter(s => s.value > 0);

    const topSuppliers = suppliers.slice(0, 5);

    return { totalOrders, pendingOrders, confirmedOrders, shippedOrders, receivedOrders, totalValue, paidValue, pendingValue, monthlyData, statusData, topSuppliers };
  }, [orders, suppliers]);

  const filteredOrdersByDate = useMemo(() => {
    const now = new Date();
    switch (dateFilter) {
      case 'today':
        return orders.filter(o => new Date(o.createdDate) >= new Date(now.getFullYear(), now.getMonth(), now.getDate()));
      case 'week':
        return orders.filter(o => new Date(o.createdDate) >= new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000));
      case 'month':
        return orders.filter(o => new Date(o.createdDate) >= new Date(now.getFullYear(), now.getMonth() - 1, now.getDate()));
      default:
        return orders;
    }
  }, [orders, dateFilter]);

  const filteredOrders = useMemo(() => {
    return filteredOrdersByDate.filter(order => {
      const matchesSearch = order.orderNumber?.toLowerCase().includes(searchTerm.toLowerCase()) || order.supplierName?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [filteredOrdersByDate, searchTerm, statusFilter]);

  const lowStockProducts = useMemo(() => products.filter(p => (p.stockQuantity || 0) <= (p.lowStockThreshold || 10)), [products]);

  const handleSupplierChange = (e) => {
    const supplier = suppliers.find(s => s._id === e.target.value);
    setFormData(prev => ({ ...prev, supplierId: e.target.value, supplierName: supplier?.name || '', supplierDetails: supplier || null }));
  };

  const addItem = (product = null) => {
    const newItem = product 
      ? { productId: product._id, name: product.name, quantity: 1, unitPrice: product.costPrice || 0, total: product.costPrice || 0, sku: product.sku }
      : { productId: '', name: '', quantity: 1, unitPrice: 0, total: 0, sku: '' };
    setFormData(prev => ({ ...prev, items: [...prev.items, newItem] }));
  };

  const updateItem = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    if (field === 'productId') {
      const product = products.find(p => p._id === value);
      if (product) { newItems[index].name = product.name; newItems[index].sku = product.sku; newItems[index].unitPrice = product.costPrice || 0; }
    }
    newItems[index].total = newItems[index].quantity * newItems[index].unitPrice;
    setFormData(prev => ({ ...prev, items: newItems }));
  };

  const removeItem = (index) => setFormData(prev => ({ ...prev, items: prev.items.filter((_, i) => i !== index) }));

  const quickAddProduct = (product) => {
    const existingIndex = formData.items.findIndex(item => item.productId === product._id);
    if (existingIndex >= 0) {
      const newItems = [...formData.items];
      newItems[existingIndex].quantity += 1;
      newItems[existingIndex].total = newItems[existingIndex].quantity * newItems[existingIndex].unitPrice;
      setFormData(prev => ({ ...prev, items: newItems }));
    } else { addItem(product); }
  };

  const formTotals = useMemo(() => {
    const subtotal = formData.items.reduce((sum, item) => sum + (item.total || 0), 0);
    const discountAmount = subtotal * (formData.discountPercent / 100);
    const afterDiscount = subtotal - discountAmount;
    const taxAmount = afterDiscount * 0.18;
    const totalAmount = afterDiscount + taxAmount;
    return { subtotal, discountAmount, afterDiscount, taxAmount, totalAmount };
  }, [formData.items, formData.discountPercent]);

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (!formData.supplierId || formData.items.length === 0) { alert('Please select a supplier and add at least one item'); return; }
    setSubmitting(true);
    try {
      await API.post('/purchase-orders', { ...formData, items: formData.items.map(item => ({ productId: item.productId, name: item.name, quantity: item.quantity, unitPrice: item.unitPrice, total: item.total })) });
      alert('Purchase order created successfully!');
      setShowCreateModal(false);
      setFormData({ supplierId: '', supplierName: '', supplierDetails: null, expectedDeliveryDate: '', notes: '', items: [], discountPercent: 0 });
      fetchData();
      setActiveTab('orders');
    } catch (error) { console.error('Error creating order:', error); alert('Failed to create purchase order'); }
    finally { setSubmitting(false); }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try { await API.put(`/purchase-orders/${orderId}/status`, { status: newStatus }); fetchData(); }
    catch (error) { console.error('Error updating status:', error); alert('Failed to update order status'); }
  };

  const handleReceiveItems = async (orderId) => {
    try { await API.put(`/purchase-orders/${orderId}/receive`, {}); alert('Items received successfully!'); fetchData(); }
    catch (error) { console.error('Error receiving items:', error); alert('Failed to receive items'); }
  };

  const handleViewOrder = (order) => { setSelectedOrder(order); setShowOrderModal(true); };
  const getStatusBadge = (status) => ({ 'Draft': 'draft', 'Pending': 'sent', 'Confirmed': 'acknowledged', 'Shipped': 'partially-received', 'Received': 'fully-received', 'Cancelled': 'cancelled' }[status] || 'draft');
  const formatCurrency = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount || 0);
  const formatDate = (date) => date ? new Date(date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }) : '-';
  const availableProducts = useMemo(() => { const addedIds = formData.items.map(i => i.productId).filter(Boolean); return products.filter(p => !addedIds.includes(p._id)); }, [products, formData.items]);

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px', gap: '16px' }}>
        <div style={{ width: '48px', height: '48px', border: '4px solid var(--border-color)', borderTopColor: '#f97316', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
        <p style={{ color: 'var(--text-secondary)' }}>Loading purchase data...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', maxWidth: '1600px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', boxShadow: '0 8px 24px rgba(249, 115, 22, 0.3)' }}>
            <Package size={32} />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '1.875rem', fontWeight: '700', color: 'var(--text-primary)' }}>Purchase Management</h1>
            <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Manage supplier orders, track deliveries & inventory</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={fetchData} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'var(--text-primary)', cursor: 'pointer', fontWeight: '500', transition: 'all 0.2s' }}>
            <RefreshCw size={18} /> Refresh
          </button>
          <button onClick={() => setShowCreateModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)', color: 'white', cursor: 'pointer', fontWeight: '600', boxShadow: '0 4px 12px rgba(249, 115, 22, 0.3)', transition: 'all 0.2s' }}>
            <Plus size={18} /> New Order
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '28px', background: 'var(--card-bg)', padding: '6px', borderRadius: '12px', border: '1px solid var(--border-color)', width: 'fit-content' }}>
        <button onClick={() => setActiveTab('dashboard')} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 28px', background: activeTab === 'dashboard' ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)' : 'transparent', border: 'none', borderRadius: '8px', color: activeTab === 'dashboard' ? 'white' : 'var(--text-secondary)', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s', boxShadow: activeTab === 'dashboard' ? '0 2px 8px rgba(249, 115, 22, 0.3)' : 'none' }}>
          <BarChart2 size={18} /> Dashboard
        </button>
        <button onClick={() => setActiveTab('orders')} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 28px', background: activeTab === 'orders' ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)' : 'transparent', border: 'none', borderRadius: '8px', color: activeTab === 'orders' ? 'white' : 'var(--text-secondary)', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s', boxShadow: activeTab === 'orders' ? '0 2px 8px rgba(249, 115, 22, 0.3)' : 'none' }}>
          <ShoppingCart size={18} /> Orders
        </button>
      </div>

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && (
        <div>
          {/* Stats Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '28px' }}>
            <div style={{ padding: '24px', background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-color)', position: 'relative', overflow: 'hidden', transition: 'all 0.3s' }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '80px', height: '80px', background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)', opacity: 0.1, borderRadius: '50%' }}></div>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5' }}><ShoppingCart size={26} /></div>
                <TrendingUp size={20} style={{ color: '#10b981' }} />
              </div>
              <h3 style={{ margin: '0 0 4px', fontSize: '2rem', fontWeight: '700', color: 'var(--text-primary)' }}>{stats.totalOrders}</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Orders</p>
            </div>
            
            <div style={{ padding: '24px', background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-color)', position: 'relative', overflow: 'hidden', transition: 'all 0.3s' }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '80px', height: '80px', background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)', opacity: 0.1, borderRadius: '50%' }}></div>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f59e0b' }}><Clock size={26} /></div>
                <ArrowUpRight size={20} style={{ color: '#f59e0b' }} />
              </div>
              <h3 style={{ margin: '0 0 4px', fontSize: '2rem', fontWeight: '700', color: 'var(--text-primary)' }}>{stats.pendingOrders}</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Pending Orders</p>
            </div>

            <div style={{ padding: '24px', background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-color)', position: 'relative', overflow: 'hidden', transition: 'all 0.3s' }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '80px', height: '80px', background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)', opacity: 0.1, borderRadius: '50%' }}></div>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}><PackageCheck size={26} /></div>
                <CheckCircle size={20} style={{ color: '#10b981' }} />
              </div>
              <h3 style={{ margin: '0 0 4px', fontSize: '2rem', fontWeight: '700', color: 'var(--text-primary)' }}>{stats.receivedOrders}</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Received Orders</p>
            </div>

            <div style={{ padding: '24px', background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-color)', position: 'relative', overflow: 'hidden', transition: 'all 0.3s' }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '80px', height: '80px', background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)', opacity: 0.1, borderRadius: '50%' }}></div>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f97316' }}><DollarSign size={26} /></div>
                <Target size={20} style={{ color: '#f97316' }} />
              </div>
              <h3 style={{ margin: '0 0 4px', fontSize: '1.75rem', fontWeight: '700', color: 'var(--text-primary)' }}>{formatCurrency(stats.totalValue)}</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Value</p>
            </div>
          </div>

          {/* Charts Row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '24px', marginBottom: '28px' }}>
            <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600' }}>Monthly Purchase Trends</h3>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}><div style={{ width: '10px', height: '10px', background: '#f97316', borderRadius: '2px' }}></div> Value</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={stats.monthlyData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} />
                  <YAxis stroke="var(--text-secondary)" fontSize={12} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
                  <Tooltip formatter={(value) => formatCurrency(value)} contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '12px' }} />
                  <Area type="monotone" dataKey="value" stroke="#f97316" fill="url(#colorValue)" strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600' }}>Order Status Distribution</h3>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={stats.statusData} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={4} dataKey="value" stroke="none">
                    {stats.statusData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '12px' }} />
                  <Legend iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bottom Section */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
            {/* Recent Orders */}
            <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600' }}>Recent Orders</h3>
                <button onClick={() => setActiveTab('orders')} style={{ background: 'none', border: 'none', color: '#f97316', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '600', fontSize: '0.9rem' }}>View All <ArrowRight size={16} /></button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {filteredOrders.slice(0, 5).map(order => (
                  <div key={order._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'var(--bg-primary)', borderRadius: '12px', border: '1px solid var(--border-color)', transition: 'all 0.2s', cursor: 'pointer' }} onMouseOver={(e) => { e.currentTarget.style.borderColor = '#f97316'; }} onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; }} onClick={() => handleViewOrder(order)}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: order.status === 'Received' ? '#d1fae5' : order.status === 'Pending' ? '#fef3c7' : '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Package size={20} style={{ color: order.status === 'Received' ? '#059669' : order.status === 'Pending' ? '#d97706' : '#2563eb' }} />
                      </div>
                      <div>
                        <p style={{ margin: 0, fontWeight: '600', fontSize: '0.95rem' }}>{order.orderNumber}</p>
                        <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{order.supplierName}</p>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ margin: 0, fontWeight: '600', fontSize: '0.95rem' }}>{formatCurrency(order.totalAmount)}</p>
                      <span style={{ padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '600', background: order.status === 'Received' ? '#d1fae5' : order.status === 'Pending' ? '#fef3c7' : '#dbeafe', color: order.status === 'Received' ? '#059669' : order.status === 'Pending' ? '#d97706' : '#2563eb' }}>{order.status}</span>
                    </div>
                  </div>
                ))}
                {filteredOrders.length === 0 && (
                  <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                    <Package size={40} style={{ opacity: 0.3, marginBottom: '12px' }} />
                    <p>No orders found</p>
                  </div>
                )}
              </div>
            </div>

            {/* Suppliers & Low Stock */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Suppliers */}
              <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
                <h3 style={{ margin: '0 0 16px', fontSize: '1.1rem', fontWeight: '600' }}>Top Suppliers</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {suppliers.slice(0, 4).map((supplier, index) => (
                    <div key={supplier._id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg-primary)', borderRadius: '10px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '700', fontSize: '0.9rem' }}>{supplier.name?.charAt(0) || 'S'}</div>
                      <div style={{ flex: 1 }}>
                        <p style={{ margin: 0, fontWeight: '600', fontSize: '0.9rem' }}>{supplier.name}</p>
                        {supplier.phone && <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{supplier.phone}</p>}
                      </div>
                    </div>
                  ))}
                  {suppliers.length === 0 && (
                    <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '20px' }}>No suppliers found</p>
                  )}
                </div>
              </div>

              {/* Low Stock Alerts */}
              {lowStockProducts.length > 0 && (
                <div style={{ background: '#fef2f2', padding: '24px', borderRadius: '16px', border: '1px solid #fecaca' }}>
                  <h3 style={{ margin: '0 0 16px', fontSize: '1.1rem', fontWeight: '600', color: '#dc2626', display: 'flex', alignItems: 'center', gap: '8px' }}><AlertTriangle size={20} /> Low Stock Alerts ({lowStockProducts.length})</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {lowStockProducts.slice(0, 3).map(product => (
                      <div key={product._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'white', borderRadius: '10px', border: '1px solid #fecaca' }}>
                        <div>
                          <p style={{ margin: 0, fontWeight: '600', fontSize: '0.9rem' }}>{product.name}</p>
                          <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: '#dc2626' }}>Stock: {product.stockQuantity || 0}</p>
                        </div>
                        <button onClick={() => { setShowCreateModal(true); quickAddProduct(product); }} style={{ padding: '8px 16px', background: '#dc2626', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '600' }}>Order</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div>
          <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 18px', background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '10px', flex: '1', maxWidth: '320px' }}>
              <Search size={18} style={{ color: 'var(--text-secondary)' }} />
              <input type="text" placeholder="Search orders..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ border: 'none', background: 'transparent', outline: 'none', flex: 1, color: 'var(--text-primary)', fontSize: '0.95rem' }} />
            </div>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ padding: '12px 18px', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.95rem' }}>
              <option value="all">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Shipped">Shipped</option>
              <option value="Received">Received</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} style={{ padding: '12px 18px', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.95rem' }}>
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '20px' }}>
            {filteredOrders.map(order => (
              <div key={order._id} style={{ background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-color)', overflow: 'hidden', transition: 'all 0.3s' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.1)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <div style={{ padding: '20px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <span style={{ fontWeight: '700', color: '#4f46e5', fontSize: '1.1rem' }}>{order.orderNumber}</span>
                    <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{order.supplierName}</p>
                  </div>
                  <span style={{ padding: '6px 14px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600', background: order.status === 'Received' ? '#d1fae5' : order.status === 'Pending' ? '#fef3c7' : order.status === 'Cancelled' ? '#fee2e2' : '#dbeafe', color: order.status === 'Received' ? '#059669' : order.status === 'Pending' ? '#d97706' : order.status === 'Cancelled' ? '#dc2626' : '#2563eb' }}>{order.status}</span>
                </div>
                <div style={{ padding: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div><p style={{ margin: '0 0 4px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Order Date</p><p style={{ margin: 0, fontWeight: '600' }}>{formatDate(order.createdDate)}</p></div>
                  <div><p style={{ margin: '0 0 4px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Expected</p><p style={{ margin: 0, fontWeight: '600' }}>{formatDate(order.expectedDeliveryDate)}</p></div>
                  <div><p style={{ margin: '0 0 4px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Items</p><p style={{ margin: 0, fontWeight: '600' }}>{order.items?.length || 0}</p></div>
                  <div><p style={{ margin: '0 0 4px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Total</p><p style={{ margin: 0, fontWeight: '700', color: '#059669' }}>{formatCurrency(order.totalAmount)}</p></div>
                </div>
                <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border-color)', background: 'var(--bg-primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Balance: <strong>{formatCurrency(order.balanceAmount)}</strong></span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={() => handleViewOrder(order)} style={{ padding: '8px 12px', background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '8px', cursor: 'pointer' }}><Eye size={16} /></button>
                    {order.status === 'Pending' && <button onClick={() => handleUpdateStatus(order._id, 'Confirmed')} style={{ padding: '8px 12px', background: '#3b82f6', border: 'none', borderRadius: '8px', cursor: 'pointer', color: 'white' }}><CheckCircle size={16} /></button>}
                    {order.status === 'Confirmed' && <button onClick={() => handleUpdateStatus(order._id, 'Shipped')} style={{ padding: '8px 12px', background: '#8b5cf6', border: 'none', borderRadius: '8px', cursor: 'pointer', color: 'white' }}><Truck size={16} /></button>}
                    {order.status === 'Shipped' && <button onClick={() => handleReceiveItems(order._id)} style={{ padding: '8px 12px', background: '#10b981', border: 'none', borderRadius: '8px', cursor: 'pointer', color: 'white' }}><PackageCheck size={16} /></button>}
                  </div>
                </div>
              </div>
            ))}
            {filteredOrders.length === 0 && (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
                <Package size={48} style={{ opacity: 0.3, marginBottom: '16px' }} />
                <p style={{ fontSize: '1.1rem' }}>No orders found</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Create Order Modal */}
      {showCreateModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }} onClick={() => setShowCreateModal(false)}>
          <div style={{ background: 'var(--card-bg)', borderRadius: '20px', width: '100%', maxWidth: '1000px', maxHeight: '90vh', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '700' }}>Create Purchase Order</h2>
              <button onClick={() => setShowCreateModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', borderRadius: '8px', color: 'var(--text-secondary)' }}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmitOrder} style={{ maxHeight: 'calc(90vh - 140px)', overflow: 'auto' }}>
              <div style={{ padding: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Supplier *</label>
                    <select value={formData.supplierId} onChange={handleSupplierChange} required style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'var(--text-primary)', fontSize: '1rem' }}>
                      <option value="">Select Supplier</option>
                      {suppliers.length === 0 ? (
                        <option value="" disabled>No suppliers - add in Suppliers page</option>
                      ) : (
                        suppliers.map(s => (
                          <option key={s._id} value={s._id}>{s.name} {s.phone ? `| Ph: ${s.phone}` : ''}</option>
                        ))
                      )}
                    </select>
                    {formData.supplierDetails && (
                      <div style={{ marginTop: '10px', padding: '14px', background: '#f0fdf4', borderRadius: '10px', border: '1px solid #86efac' }}>
                        <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: '#166534' }}><strong>Contact:</strong></p>
                        {formData.supplierDetails.email && <p style={{ margin: '0 0 2px', fontSize: '0.8rem', color: '#166534' }}>Email: {formData.supplierDetails.email}</p>}
                        {formData.supplierDetails.phone && <p style={{ margin: 0, fontSize: '0.8rem', color: '#166534' }}>Phone: {formData.supplierDetails.phone}</p>}
                      </div>
                    )}
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Expected Delivery</label>
                    <input type="date" value={formData.expectedDeliveryDate} onChange={(e) => setFormData(p => ({ ...p, expectedDeliveryDate: e.target.value }))} style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'var(--text-primary)', fontSize: '1rem' }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                  <div style={{ background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
                    <div style={{ padding: '18px', borderBottom: '1px solid var(--border-color)' }}><h4 style={{ margin: 0, fontWeight: '600' }}>Products</h4></div>
                    <div style={{ maxHeight: '380px', overflow: 'auto', padding: '14px' }}>
                      {availableProducts.map(product => (
                        <div key={product._id} onClick={() => quickAddProduct(product)} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px', background: 'var(--bg-primary)', borderRadius: '12px', marginBottom: '10px', cursor: 'pointer', transition: 'all 0.2s', border: '2px solid transparent' }} onMouseOver={(e) => { e.currentTarget.style.borderColor = '#f97316'; }} onMouseOut={(e) => { e.currentTarget.style.borderColor = 'transparent'; }}>
                          <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'var(--card-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Package size={22} /></div>
                          <div style={{ flex: 1 }}><p style={{ margin: 0, fontWeight: '600', fontSize: '0.95rem' }}>{product.name}</p><p style={{ margin: '3px 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{product.sku} • {formatCurrency(product.costPrice || 0)}</p></div>
                          <button type="button" style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#f97316', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(249, 115, 22, 0.3)' }}><Plus size={18} /></button>
                        </div>
                      ))}
                      {availableProducts.length === 0 && <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '40px' }}>All products added</p>}
                    </div>
                  </div>

                  <div style={{ background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
                    <div style={{ padding: '18px', borderBottom: '1px solid var(--border-color)' }}><h4 style={{ margin: 0, fontWeight: '600' }}>Order Items ({formData.items.length})</h4></div>
                    <div style={{ maxHeight: '280px', overflow: 'auto', padding: '14px' }}>
                      {formData.items.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}><ShoppingCart size={36} style={{ opacity: 0.3 }} /><p>No items added</p></div>
                      ) : (
                        formData.items.map((item, index) => (
                          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '14px', background: 'var(--bg-primary)', borderRadius: '12px', marginBottom: '10px' }}>
                            <div style={{ flex: 1 }}><p style={{ margin: 0, fontWeight: '600', fontSize: '0.95rem' }}>{item.name}</p><p style={{ margin: '3px 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{formatCurrency(item.unitPrice)}</p></div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <button type="button" onClick={() => updateItem(index, 'quantity', Math.max(1, item.quantity - 1))} style={{ width: '28px', height: '28px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', cursor: 'pointer', fontWeight: '600' }}>-</button>
                              <span style={{ minWidth: '28px', textAlign: 'center', fontWeight: '700' }}>{item.quantity}</span>
                              <button type="button" onClick={() => updateItem(index, 'quantity', item.quantity + 1)} style={{ width: '28px', height: '28px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', cursor: 'pointer', fontWeight: '600' }}>+</button>
                            </div>
                            <div style={{ minWidth: '80px', textAlign: 'right' }}><p style={{ margin: 0, fontWeight: '700', color: '#059669' }}>{formatCurrency(item.total)}</p></div>
                            <button type="button" onClick={() => removeItem(index)} style={{ width: '28px', height: '28px', borderRadius: '6px', border: 'none', background: '#fee2e2', color: '#dc2626', cursor: 'pointer' }}><X size={14} /></button>
                          </div>
                        ))
                      )}
                    </div>
                    <div style={{ padding: '18px', borderTop: '1px solid var(--border-color)', background: 'var(--bg-primary)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}><span>Subtotal</span><span>{formatCurrency(formTotals.subtotal)}</span></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}><span>Discount ({formData.discountPercent}%)</span><span style={{ color: '#059669' }}>-{formatCurrency(formTotals.discountAmount)}</span></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}><span>Tax (18%)</span><span>{formatCurrency(formTotals.taxAmount)}</span></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '12px', borderTop: '2px solid var(--border-color)', fontWeight: '700', fontSize: '1.1rem' }}><span>Total</span><span style={{ color: '#059669', fontSize: '1.25rem' }}>{formatCurrency(formTotals.totalAmount)}</span></div>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Notes</label>
                  <textarea value={formData.notes} onChange={(e) => setFormData(p => ({ ...p, notes: e.target.value }))} rows={3} style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'var(--text-primary)', fontSize: '1rem', resize: 'vertical' }} placeholder="Add any notes for this order..." />
                </div>
              </div>
              <div style={{ padding: '20px 24px', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button type="button" onClick={() => setShowCreateModal(false)} style={{ padding: '14px 28px', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', cursor: 'pointer', fontWeight: '600' }}>Cancel</button>
                <button type="submit" disabled={submitting} style={{ padding: '14px 28px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)', color: 'white', cursor: 'pointer', fontWeight: '600', boxShadow: '0 4px 12px rgba(249, 115, 22, 0.3)' }}>{submitting ? 'Creating...' : 'Create Order'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Order Details Modal */}
      {showOrderModal && selectedOrder && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }} onClick={() => setShowOrderModal(false)}>
          <div style={{ background: 'var(--card-bg)', borderRadius: '20px', width: '100%', maxWidth: '650px', maxHeight: '90vh', overflow: 'auto', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '700' }}>{selectedOrder.orderNumber}</h2>
              <button onClick={() => setShowOrderModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', borderRadius: '8px', color: 'var(--text-secondary)' }}><X size={20} /></button>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                <div style={{ padding: '18px', background: 'var(--bg-primary)', borderRadius: '12px' }}><p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Supplier</p><p style={{ margin: 0, fontWeight: '600' }}>{selectedOrder.supplierName}</p></div>
                <div style={{ padding: '18px', background: 'var(--bg-primary)', borderRadius: '12px' }}><p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Status</p><span style={{ padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600', background: selectedOrder.status === 'Received' ? '#d1fae5' : selectedOrder.status === 'Pending' ? '#fef3c7' : '#dbeafe', color: selectedOrder.status === 'Received' ? '#059669' : selectedOrder.status === 'Pending' ? '#d97706' : '#2563eb' }}>{selectedOrder.status}</span></div>
                <div style={{ padding: '18px', background: 'var(--bg-primary)', borderRadius: '12px' }}><p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Order Date</p><p style={{ margin: 0, fontWeight: '600' }}>{formatDate(selectedOrder.createdDate)}</p></div>
                <div style={{ padding: '18px', background: 'var(--bg-primary)', borderRadius: '12px' }}><p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Expected</p><p style={{ margin: 0, fontWeight: '600' }}>{formatDate(selectedOrder.expectedDeliveryDate)}</p></div>
              </div>
              <h4 style={{ margin: '0 0 14px' }}>Items</h4>
              <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
                <thead><tr style={{ borderBottom: '2px solid var(--border-color)' }}><th style={{ padding: '10px', textAlign: 'left', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Product</th><th style={{ padding: '10px', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Qty</th><th style={{ padding: '10px', textAlign: 'right', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Total</th></tr></thead>
                <tbody>
                  {selectedOrder.items?.map((item, i) => (<tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}><td style={{ padding: '12px' }}>{item.name}</td><td style={{ padding: '12px', textAlign: 'center' }}>{item.quantity}</td><td style={{ padding: '12px', textAlign: 'right', fontWeight: '600' }}>{formatCurrency(item.total)}</td></tr>))}
                </tbody>
              </table>
              <div style={{ padding: '18px', background: 'var(--bg-primary)', borderRadius: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}><span>Total</span><span style={{ fontWeight: '700', fontSize: '1.1rem' }}>{formatCurrency(selectedOrder.totalAmount)}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Balance</span><span style={{ fontWeight: '600', color: '#dc2626' }}>{formatCurrency(selectedOrder.balanceAmount)}</span></div>
              </div>
            </div>
            <div style={{ padding: '20px 24px', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button onClick={() => setShowOrderModal(false)} style={{ padding: '12px 24px', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', cursor: 'pointer', fontWeight: '600' }}>Close</button>
              {selectedOrder.status === 'Pending' && <button onClick={() => { handleUpdateStatus(selectedOrder._id, 'Confirmed'); setShowOrderModal(false); }} style={{ padding: '12px 24px', borderRadius: '10px', border: 'none', background: '#3b82f6', color: 'white', cursor: 'pointer', fontWeight: '600' }}>Confirm</button>}
              {selectedOrder.status === 'Confirmed' && <button onClick={() => { handleUpdateStatus(selectedOrder._id, 'Shipped'); setShowOrderModal(false); }} style={{ padding: '12px 24px', borderRadius: '10px', border: 'none', background: '#8b5cf6', color: 'white', cursor: 'pointer', fontWeight: '600' }}>Mark Shipped</button>}
              {selectedOrder.status === 'Shipped' && <button onClick={() => { handleReceiveItems(selectedOrder._id); setShowOrderModal(false); }} style={{ padding: '12px 24px', borderRadius: '10px', border: 'none', background: '#10b981', color: 'white', cursor: 'pointer', fontWeight: '600' }}>Receive Items</button>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PurchaseManagement;
import React, { useEffect, useState } from 'react';
import { Search, Package, Truck, CheckCircle, Clock, X, Eye, RefreshCw } from 'lucide-react';
import API from '../utils/api';
import { useCart } from '../context/CartContext';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const { fetchAllOrders } = useCart();

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (!loading) setTimeout(() => setIsLoaded(true), 100);
  }, [loading]);

  const fetchData = async () => {
    try {
      setLoading(true);
      // First try to fetch from API
      try {
        const response = await API.get('/orders');
        if (response.data.success) {
          const transformedOrders = response.data.orders.map(order => ({
            _id: order._id,
            orderId: order.orderId,
            items: order.items,
            total: order.totalAmount,
            deliveryAddress: order.deliveryAddress,
            status: order.status,
            orderDate: order.orderDate,
            estimatedDelivery: order.estimatedDelivery,
            timeline: order.timeline,
            customerName: order.customerName,
            customerEmail: order.customerEmail
          }));
          
          // Only set orders if we have data from API
          if (transformedOrders.length > 0) {
            setOrders(transformedOrders);
            setLoading(false);
            return;
          }
        }
      } catch (apiErr) {
        console.log('API error, using local orders:', apiErr.message);
      }
      
      // Fallback: read from localStorage
      const savedOrders = localStorage.getItem('orders');
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      }
    } catch (err) {
      console.error("Error loading orders", err);
      // Fallback to localStorage
      const savedOrders = localStorage.getItem('orders');
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      }
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Processing': '#8b5cf6',
      'Confirmed': '#3b82f6',
      'Shipped': '#06b6d4',
      'Out for Delivery': '#f59e0b',
      'Delivered': '#22c55e',
      'Cancelled': '#ef4444'
    };
    return colors[status] || '#6b7280';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered': return <CheckCircle size={14} />;
      case 'Out for Delivery': 
      case 'Shipped': return <Truck size={14} />;
      case 'Cancelled': return <X size={14} />;
      default: return <Clock size={14} />;
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      if (newStatus === 'Confirmed') {
        await API.put(`/orders/${orderId}/confirm`);
      } else if (newStatus === 'Shipped') {
        const trackingNumber = prompt('Enter tracking number:');
        const carrier = prompt('Enter carrier name (e.g., Delhivery, FedEx):');
        await API.put(`/orders/${orderId}/ship`, { trackingNumber, carrier });
      } else if (newStatus === 'Out for Delivery') {
        await API.put(`/orders/${orderId}/out-for-delivery`);
      } else if (newStatus === 'Delivered') {
        await API.put(`/orders/${orderId}/deliver`);
      } else {
        await API.put(`/orders/${orderId}/status`, { status: newStatus });
      }
      fetchData(); // Refresh the list
      setSelectedOrder(null);
    } catch (err) {
      console.error("Error updating status", err);
      alert('Failed to update order status: ' + (err.response?.data?.message || err.message));
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
      <div className="page-header page-header-loaded">
        <h1>Customer Orders</h1>
        <p>View and manage all customer orders</p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="text"
            placeholder="Search by Order ID or Customer Name..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="form-control"
            style={{ paddingLeft: 36 }}
          />
        </div>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="form-control"
          style={{ width: 'auto', minWidth: 150 }}
        >
          <option value="all">All Status</option>
          <option value="Processing">Processing</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Shipped">Shipped</option>
          <option value="Out for Delivery">Out for Delivery</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
        <button
          onClick={fetchData}
          className="btn btn-secondary"
          style={{ display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {/* Orders Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {filteredOrders.length === 0 ? (
          <div className="card card-loaded" style={{ padding: 60, textAlign: 'center' }}>
            <Package size={64} style={{ opacity: 0.5, marginBottom: 16 }} />
            <p style={{ fontSize: '1.1rem' }}>No orders found</p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div
              key={order._id}
              className="card card-loaded"
              style={{
                padding: 20,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onClick={() => setSelectedOrder(order)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Order #{order.orderId}</span>
                    <span
                      style={{
                        padding: '4px 12px',
                        borderRadius: 100,
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: 'white',
                        background: getStatusColor(order.status),
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4
                      }}
                    >
                      {getStatusIcon(order.status)} {order.status}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0 }}>
                    Customer: <strong>{order.customerName}</strong>
                    {order.customerEmail && <span> • {order.customerEmail}</span>}
                  </p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '4px 0 0' }}>
                    {new Date(order.orderDate).toLocaleDateString()} at {new Date(order.orderDate).toLocaleTimeString()}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--primary-color)' }}>
                    ₹{order.total?.toFixed(2)}
                  </span>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '4px 0 0' }}>
                    {order.items?.length || 0} item(s)
                  </p>
                </div>
              </div>

              {/* Timeline Preview */}
              <div style={{ position: 'relative', marginTop: 16 }}>
                <div style={{
                  position: 'absolute',
                  top: 10,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: 'var(--border-color)'
                }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}>
                  {['Order Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'].map((step, index) => {
                    const timelineItem = order.timeline?.find(t => t.status === step);
                    const isCompleted = timelineItem?.completed;
                    return (
                      <div key={step} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                        <div
                          style={{
                            width: 20,
                            height: 20,
                            borderRadius: '50%',
                            background: isCompleted ? getStatusColor(order.status) : 'var(--bg-secondary)',
                            border: '2px solid',
                            borderColor: isCompleted ? getStatusColor(order.status) : 'var(--border-color)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          {isCompleted && <CheckCircle size={12} color="white" />}
                        </div>
                        <span style={{ fontSize: '0.7rem', color: isCompleted ? 'var(--text-primary)' : 'var(--text-secondary)', marginTop: 4, textAlign: 'center' }}>
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: 20
          }}
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="card"
            style={{
              maxWidth: 700,
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto',
              padding: 24
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ margin: 0 }}>Order Details</h2>
              <button
                onClick={() => setSelectedOrder(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 8
                }}
              >
                <X size={24} />
              </button>
            </div>

            {/* Order Info */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginBottom: 20 }}>
              <div>
                <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Order ID</p>
                <p style={{ margin: 0, fontWeight: 700, fontSize: '1.1rem', color: '#4f46e5' }}>#{selectedOrder.orderId}</p>
              </div>
              <div>
                <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Status</p>
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: 100,
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: 'white',
                    background: getStatusColor(selectedOrder.status)
                  }}
                >
                  {selectedOrder.status}
                </span>
              </div>
              <div>
                <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Customer</p>
                <p style={{ margin: 0, fontWeight: 600 }}>{selectedOrder.customerName}</p>
                {selectedOrder.customerEmail && (
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{selectedOrder.customerEmail}</p>
                )}
              </div>
              <div>
                <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Order Date</p>
                <p style={{ margin: 0, fontWeight: 600 }}>
                  {new Date(selectedOrder.orderDate).toLocaleDateString()} at {new Date(selectedOrder.orderDate).toLocaleTimeString()}
                </p>
              </div>
            </div>

            {/* Delivery Address */}
            {selectedOrder.deliveryAddress && (
              <div style={{ marginBottom: 20, padding: 16, background: 'var(--bg-primary)', borderRadius: 12 }}>
                <p style={{ margin: '0 0 8px', fontWeight: 600 }}>Delivery Address</p>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {selectedOrder.deliveryAddress.name}<br />
                  {selectedOrder.deliveryAddress.street && <>{selectedOrder.deliveryAddress.street}<br /></>}
                  {selectedOrder.deliveryAddress.city && <>{selectedOrder.deliveryAddress.city}, {selectedOrder.deliveryAddress.state} {selectedOrder.deliveryAddress.zipCode}</>}
                  {selectedOrder.deliveryAddress.phone && <><br />Phone: {selectedOrder.deliveryAddress.phone}</>}
                </p>
              </div>
            )}

            {/* Items */}
            <div style={{ marginBottom: 20 }}>
              <p style={{ margin: '0 0 12px', fontWeight: 600 }}>Order Items</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {selectedOrder.items?.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: 12,
                      background: 'var(--bg-primary)',
                      borderRadius: 8
                    }}
                  >
                    <div style={{
                      width: 40,
                      height: 40,
                      borderRadius: 8,
                      background: 'var(--primary-color)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 700
                    }}>
                      {item.productName?.charAt(0) || 'P'}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ margin: 0, fontWeight: 600 }}>{item.productName}</p>
                      <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        ₹{item.productPrice} × {item.quantity}
                      </p>
                    </div>
                    <p style={{ margin: 0, fontWeight: 700 }}>₹{item.subtotal?.toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 600 }}>Total</span>
                <span style={{ fontWeight: 700, fontSize: '1.2rem', color: 'var(--primary-color)' }}>
                  ₹{selectedOrder.total?.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Update Status */}
            {selectedOrder.status !== 'Cancelled' && selectedOrder.status !== 'Delivered' && (
              <div>
                <p style={{ margin: '0 0 12px', fontWeight: 600 }}>Update Status</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {['Processing', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'].map(status => (
                    <button
                      key={status}
                      onClick={() => handleStatusUpdate(selectedOrder._id, status)}
                      disabled={selectedOrder.status === status}
                      style={{
                        padding: '8px 16px',
                        borderRadius: 8,
                        border: '1px solid var(--border-color)',
                        background: selectedOrder.status === status ? getStatusColor(status) : 'white',
                        color: selectedOrder.status === status ? 'white' : 'var(--text-primary)',
                        cursor: selectedOrder.status === status ? 'default' : 'pointer',
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        opacity: selectedOrder.status === status ? 1 : 0.7
                      }}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;

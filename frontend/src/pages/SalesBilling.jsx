import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, Plus, Minus, Trash2, Receipt, Download, Package, 
  AlertCircle, CheckCircle, X, RefreshCw, FileText, TrendingUp, 
  ShoppingCart, CreditCard, Clock, Calendar, User, Phone,
  ArrowRight, Sparkles, Box, Zap, BarChart3, Filter, RotateCcw
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './SalesBilling.css';

const SalesBilling = ({ initialTab = 'billing' }) => {
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(initialTab);
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [returnOrderId, setReturnOrderId] = useState('');
  const [returnItems, setReturnItems] = useState([]);
  const [salesHistory, setSalesHistory] = useState([]);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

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
    modalOverlay: isDarkMode ? 'rgba(0, 0, 0, 0.7)' : 'rgba(0, 0, 0, 0.5)',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6'
  };

  useEffect(() => {
    fetchProducts();
    fetchSalesHistory();
  }, []);

  // Retry helper function with exponential backoff
  const fetchWithRetry = async (fn, retries = 3, delay = 1000) => {
    for (let i = 0; i < retries; i++) {
      try {
        return await fn();
      } catch (err) {
        if (err.response?.status === 429 && i < retries - 1) {
          const waitTime = delay * Math.pow(2, i);
          console.log(`Rate limited, retrying in ${waitTime}ms...`);
          await new Promise(resolve => setTimeout(resolve, waitTime));
        } else {
          throw err;
        }
      }
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetchWithRetry(() => API.get('/products'));
      setProducts(res.data || []);
    } catch (err) {
      console.error("Error loading products", err);
      showToast('Error loading products', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchSalesHistory = async () => {
    try {
      const res = await fetchWithRetry(() => API.get('/orders'));
      // Ensure salesHistory is always an array
      const data = res.data;
      if (Array.isArray(data)) {
        setSalesHistory(data);
      } else if (data && typeof data === 'object' && data.orders) {
        setSalesHistory(data.orders);
      } else if (data && typeof data === 'object' && data.data) {
        setSalesHistory(data.data);
      } else {
        setSalesHistory([]);
      }
    } catch (err) {
      console.error("Error loading sales history", err);
      setSalesHistory([]);
    }
  };

  const categories = useMemo(() => {
    const cats = ['all', ...new Set(products.map(p => p.category).filter(Boolean))];
    return cats;
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           p.productId?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  const showToast = (message, type = 'success') => {
    setToastMessage(message);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.productId === product._id);
    if (existingItem) {
      if (existingItem.quantity < product.quantity) {
        setCart(cart.map(item => 
          item.productId === product._id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ));
        showToast(`Added another ${product.name} to cart`);
      } else {
        showToast('Insufficient stock available', 'error');
      }
    } else {
      if (product.quantity > 0) {
        setCart([...cart, {
          productId: product._id,
          productName: product.name,
          productPrice: product.price,
          quantity: 1,
          availableStock: product.quantity,
          category: product.category
        }]);
      } else {
        showToast('Product out of stock', 'error');
      }
    }
  };

  const updateQuantity = (productId, change) => {
    const item = cart.find(i => i.productId === productId);
    const product = products.find(p => p._id === productId);
    
    if (item) {
      const newQty = item.quantity + change;
      if (newQty > 0 && newQty <= product.quantity) {
        setCart(cart.map(i => 
          i.productId === productId ? { ...i, quantity: newQty } : i
        ));
      } else if (newQty <= 0) {
        removeFromCart(productId);
      } else {
        showToast('Insufficient stock available', 'error');
      }
    }
  };

  const removeFromCart = (productId) => {
    const item = cart.find(i => i.productId === productId);
    setCart(cart.filter(item => item.productId !== productId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.productPrice * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const getStockStatus = (product) => {
    if (product.quantity === 0) return { label: 'Out of Stock', color: '#ef4444', bg: '#fef2f2' };
    if (product.quantity <= product.minStockLevel) return { label: 'Low Stock', color: '#f59e0b', bg: '#fffbeb' };
    return { label: 'In Stock', color: '#10b981', bg: '#ecfdf5' };
  };

  const checkStockAvailability = async () => {
    try {
      const res = await API.get('/products');
      const allProducts = res.data || [];
      const lowStock = allProducts.filter(p => p.quantity <= p.minStockLevel);
      
      if (lowStock.length > 0) {
        showToast(`${lowStock.length} products need attention`, 'warning');
      } else {
        showToast('All products are adequately stocked!');
      }
    } catch (err) {
      console.error("Error checking stock", err);
    }
  };

  const handleCreateReturn = async () => {
    if (!returnOrderId.trim()) {
      showToast('Please enter an order ID', 'error');
      return;
    }

    setLoading(true);
    try {
      // Try with the orderId field first
      let res = await API.get(`/orders/${returnOrderId}`);
      
      let order = null;
      
      // Handle different response formats
      if (res.data) {
        // If response has success field
        if (res.data.success === true && res.data.order) {
          order = res.data.order;
        } 
        // If response directly has order data
        else if (res.data.orderId) {
          order = res.data;
        }
        // If response has data array with orders
        else if (Array.isArray(res.data) && res.data.length > 0) {
          order = res.data[0];
        }
      }

      if (order) {
        // Map items from the order
        const items = (order.items || []).map(item => ({
          productId: item.productId?._id || item.productId,
          productName: item.productName || item.productId?.name || item.name,
          quantity: item.quantity,
          subtotal: item.subtotal || (item.productPrice * item.quantity)
        }));
        setReturnItems(items);
        showToast('Order found successfully');
      } else {
        showToast('Order not found', 'error');
      }
    } catch (err) {
      console.error("Error fetching order", err);
      // Check if it's a 404 or other error
      if (err.response?.status === 404) {
        showToast('Order not found', 'error');
      } else if (err.response?.status === 401) {
        showToast('Please login to process returns', 'error');
      } else {
        showToast('Error finding order. Please try again.', 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  const processReturn = async () => {
    if (returnItems.length === 0) {
      showToast('No items to return', 'error');
      return;
    }

    setLoading(true);
    try {
      // First restore product quantities with retry logic
      for (const item of returnItems) {
        const productId = item.productId?._id || item.productId;
        if (productId) {
          try {
            const productRes = await fetchWithRetry(() => API.get(`/products/${productId}`));
            const currentQty = productRes.data?.quantity || 0;
            await fetchWithRetry(() => API.put(`/products/${productId}`, {
              quantity: currentQty + item.quantity
            }), 3, 500);
          } catch (err) {
            console.error(`Error updating product ${productId}`, err);
          }
        }
      }

      // Update order status with retry logic
      await fetchWithRetry(() => API.put(`/orders/${returnOrderId}`, {
        returnStatus: 'Return Completed',
        returnDate: new Date()
      }), 3, 500);

      showToast('Return processed successfully!');
      setShowReturnModal(false);
      setReturnOrderId('');
      setReturnItems([]);
      fetchProducts();
    } catch (err) {
      console.error("Error processing return", err);
      showToast('Failed to process return', 'error');
    } finally {
      setLoading(false);
    }
  };

  const generatePDF = (billData) => {
    const doc = new jsPDF();
    
    doc.setFontSize(22);
    doc.setTextColor(79, 70, 229);
    doc.text('StockFlow', 14, 20);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text('Sales Bill / Invoice', 14, 28);
    
    doc.setFontSize(10);
    doc.text(`Bill No: ${billData.billNumber}`, 14, 36);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 14, 42);
    doc.text(`Time: ${new Date().toLocaleTimeString()}`, 14, 48);
    
    doc.setFontSize(11);
    doc.setTextColor(0);
    doc.text('Customer Details:', 14, 58);
    doc.setFontSize(10);
    doc.text(`Name: ${billData.customerName || 'N/A'}`, 14, 64);
    doc.text(`Phone: ${billData.customerPhone || 'N/A'}`, 14, 70);
    
    const tableData = billData.items.map(item => [
      item.productName,
      item.quantity.toString(),
      `Rs ${item.productPrice.toFixed(2)}`,
      `Rs ${(item.productPrice * item.quantity).toFixed(2)}`
    ]);

    autoTable(doc, {
      startY: 80,
      head: [['Product', 'Qty', 'Rate', 'Amount']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [79, 70, 229] },
      styles: { fontSize: 10 }
    });

    const finalY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(12);
    doc.setTextColor(79, 70, 229);
    doc.text(`Total Amount: Rs ${billData.total.toFixed(2)}`, 14, finalY);
    
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text('Thank you for your business!', 14, finalY + 20);
    doc.text('Powered by StockFlow', 14, finalY + 26);

    doc.save(`Bill_${billData.billNumber}.pdf`);
  };

  const handleBilling = async () => {
    if (cart.length === 0) {
      showToast('Please add items to cart', 'error');
      return;
    }

    const billNumber = 'BILL' + Date.now().toString().slice(-8);
    
    try {
      const orderData = {
        customerId: user?._id || 'guest',
        customerName: customerName || 'Guest Customer',
        customerEmail: '',
        items: cart.map(item => ({
          productId: item.productId,
          productName: item.productName,
          productPrice: item.productPrice,
          quantity: item.quantity,
          subtotal: item.productPrice * item.quantity
        })),
        totalAmount: cartTotal,
        deliveryAddress: { name: customerName, phone: customerPhone },
        paymentMethod: 'Cash'
      };

      await API.post('/orders', orderData);

      for (const item of cart) {
        const product = products.find(p => p._id === item.productId);
        if (product) {
          await API.put(`/products/${item.productId}`, {
            quantity: product.quantity - item.quantity
          });
        }
      }

      const billData = {
        billNumber,
        customerName,
        customerPhone,
        items: cart,
        total: cartTotal
      };
      generatePDF(billData);

      setCart([]);
      setCustomerName('');
      setCustomerPhone('');
      fetchProducts();
      fetchSalesHistory();
    } catch (err) {
      console.error("Error creating bill", err);
      const errorMsg = err.response?.data?.message || err.response?.data?.msg || err.message || 'Failed to create bill';
      showToast(`Error: ${errorMsg}`, 'error');
    }
  };

  const todaySales = useMemo(() => {
    const today = new Date().toDateString();
    const history = Array.isArray(salesHistory) ? salesHistory : [];
    return history.filter(order => 
      order && order.orderDate && new Date(order.orderDate).toDateString() === today
    ).reduce((sum, order) => sum + (order.totalAmount || 0), 0);
  }, [salesHistory]);

  const todayOrders = useMemo(() => {
    const today = new Date().toDateString();
    const history = Array.isArray(salesHistory) ? salesHistory : [];
    return history.filter(order => 
      order && order.orderDate && new Date(order.orderDate).toDateString() === today
    ).length;
  }, [salesHistory]);

  return (
    <div className="sales-billing-container" style={{ background: theme.bg, minHeight: '100vh' }}>
      {/* Toast Notification */}
      {showSuccessToast && (
        <div className={`toast-notification ${toastMessage.includes('error') ? 'error' : ''}`}>
          <div className="toast-content">
            {toastMessage.includes('error') ? <AlertCircle size={20} /> : <CheckCircle size={20} />}
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Header Section */}
      <div className="sales-header" style={{ background: theme.cardBg, borderBottom: `1px solid ${theme.border}` }}>
        <div className="header-content">
          <div className="header-title">
            <div className="title-icon">
              <ShoppingCart size={28} />
            </div>
            <div>
              <h1 style={{ color: theme.text }}>Sales Center</h1>
              <p style={{ color: theme.textSecondary }}>Manage billing, returns & inventory</p>
            </div>
          </div>
          <div className="header-stats">
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}>
                <TrendingUp size={20} />
              </div>
              <div className="stat-info">
                <span className="stat-value">Rs {todaySales.toFixed(2)}</span>
                <span className="stat-label">Today's Sales</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
                <Receipt size={20} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{todayOrders}</span>
                <span className="stat-label">Orders Today</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
                <ShoppingCart size={20} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{cartItemCount}</span>
                <span className="stat-label">In Cart</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation" style={{ background: theme.cardBg, borderBottom: `1px solid ${theme.border}` }}>
        <button 
          className={`tab-btn ${activeTab === 'billing' ? 'active' : ''}`}
          onClick={() => setActiveTab('billing')}
          style={{ color: activeTab === 'billing' ? theme.text : theme.textSecondary }}
        >
          <div className="tab-icon"><Receipt size={20} /></div>
          <div className="tab-text">
            <span className="tab-title">Billing</span>
            <span className="tab-desc">Create new bills</span>
          </div>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'returns' ? 'active' : ''}`}
          onClick={() => setActiveTab('returns')}
          style={{ color: activeTab === 'returns' ? theme.text : theme.textSecondary }}
        >
          <div className="tab-icon"><RefreshCw size={20} /></div>
          <div className="tab-text">
            <span className="tab-title">Returns</span>
            <span className="tab-desc">Process returns</span>
          </div>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'stock-check' ? 'active' : ''}`}
          onClick={() => setActiveTab('stock-check')}
          style={{ color: activeTab === 'stock-check' ? theme.text : theme.textSecondary }}
        >
          <div className="tab-icon"><Package size={20} /></div>
          <div className="tab-text">
            <span className="tab-title">Stock Check</span>
            <span className="tab-desc">View inventory</span>
          </div>
        </button>
        <button 
          className="tab-btn"
          onClick={() => setShowHistoryModal(true)}
          style={{ color: theme.textSecondary }}
        >
          <div className="tab-icon"><FileText size={20} /></div>
          <div className="tab-text">
            <span className="tab-title">History</span>
            <span className="tab-desc">View sales history</span>
          </div>
        </button>
      </div>

      {/* Billing Tab */}
      {activeTab === 'billing' && (
        <div className="billing-layout">
          {/* Products Section */}
          <div className="products-section">
            <div className="section-header">
              <h2><Box size={22} /> Products</h2>
              <span className="item-count">{filteredProducts.length} items</span>
            </div>
            
            {/* Search and Filter */}
            <div className="search-filter-bar">
              <div className="search-box">
                <Search size={20} />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button className="clear-btn" onClick={() => setSearchTerm('')}>
                    <X size={16} />
                  </button>
                )}
              </div>
              <div className="category-filter">
                <Filter size={18} />
                <select 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat === 'all' ? 'All Categories' : cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Products Grid */}
            <div className="products-grid">
              {filteredProducts.map((product, index) => {
                const stockStatus = getStockStatus(product);
                const inCart = cart.find(item => item.productId === product._id);
                
                return (
                  <div 
                    key={product._id}
                    className={`product-card ${product.quantity === 0 ? 'out-of-stock' : ''} ${inCart ? 'in-cart' : ''}`}
                    style={{ animationDelay: `${index * 0.05}s` }}
                    onClick={() => product.quantity > 0 && addToCart(product)}
                  >
                    <div className="product-image">
                      <div className="product-icon">
                        <Package size={32} />
                      </div>
                      {inCart && (
                        <div className="cart-badge">
                          <span>{inCart.quantity}</span>
                        </div>
                      )}
                    </div>
                    <div className="product-info">
                      <h4>{product.name}</h4>
                      <p className="product-category">{product.category || 'Uncategorized'}</p>
                      <div className="product-footer">
                        <span className="product-price">Rs {product.price?.toFixed(2)}</span>
                        <span 
                          className="stock-badge"
                          style={{ 
                            backgroundColor: stockStatus.bg,
                            color: stockStatus.color
                          }}
                        >
                          {product.quantity} left
                        </span>
                      </div>
                    </div>
                    <button 
                      className="add-btn"
                      disabled={product.quantity === 0}
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Cart Section */}
          <div className="cart-section">
            <div className="cart-header">
              <div className="cart-title">
                <ShoppingCart size={24} />
                <h3>Your Cart</h3>
                {cartItemCount > 0 && <span className="cart-count">{cartItemCount}</span>}
              </div>
            </div>

            {/* Customer Details */}
            <div className="customer-section">
              <div className="input-group">
                <User size={18} />
                <input 
                  type="text" 
                  placeholder="Customer Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>
              <div className="input-group">
                <Phone size={18} />
                <input 
                  type="text" 
                  placeholder="Phone Number"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                />
              </div>
            </div>

            {/* Cart Items */}
            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <div className="empty-icon">
                    <ShoppingCart size={48} />
                  </div>
                  <p>Your cart is empty</p>
                  <span>Add products to get started</span>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div 
                    key={item.productId}
                    className="cart-item"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="item-details">
                      <h5>{item.productName}</h5>
                      <p>Rs {item.productPrice?.toFixed(2)} each</p>
                    </div>
                    <div className="item-controls">
                      <div className="quantity-control">
                        <button onClick={() => updateQuantity(item.productId, -1)}>
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.productId, 1)}>
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="item-total">
                        Rs {(item.productPrice * item.quantity).toFixed(2)}
                      </span>
                      <button 
                        className="remove-btn"
                        onClick={() => removeFromCart(item.productId)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>Rs {cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Tax (0%)</span>
                    <span>Rs 0.00</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total</span>
                    <span>Rs {cartTotal.toFixed(2)}</span>
                  </div>
                </div>
                <button className="checkout-btn" onClick={handleBilling}>
                  <Sparkles size={20} />
                  Generate Bill
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Returns Tab */}
      {activeTab === 'returns' && (
        <div className="returns-section">
          <div className="returns-card">
            <div className="returns-header">
              <div className="returns-icon">
                <RefreshCw size={40} />
              </div>
              <h2>Process Return</h2>
              <p>Enter the order ID to process a return</p>
            </div>
            
            <div className="returns-form">
              <div className="order-input-group">
                <input 
                  type="text" 
                  placeholder="Enter Order ID (e.g., ORD123456)"
                  value={returnOrderId}
                  onChange={(e) => setReturnOrderId(e.target.value)}
                />
                <button className="find-order-btn" onClick={handleCreateReturn} disabled={loading}>
                  {loading ? (
                    <span className="loading-spinner-small"></span>
                  ) : (
                    <>
                      <Search size={20} />
                      Find Order
                    </>
                  )}
                </button>
              </div>
            </div>

            {returnItems.length > 0 && (
              <div className="return-items-section">
                <h3>Order Items</h3>
                <div className="return-items-list">
                  {returnItems.map((item, index) => (
                    <div key={index} className="return-item-card">
                      <div className="return-item-info">
                        <Package size={24} />
                        <div>
                          <h4>{item.productName}</h4>
                          <p>Quantity: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="return-item-amount">
                        Rs {item.subtotal?.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <button className="process-return-btn" onClick={processReturn}>
                  <CheckCircle size={20} />
                  Confirm Return
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Stock Check Tab */}
      {activeTab === 'stock-check' && (
        <div className="stock-check-section">
          <div className="stock-header-actions">
            <button className="check-stock-btn" onClick={checkStockAvailability}>
              <Zap size={20} />
              Check Stock Levels
            </button>
          </div>

          <div className="stock-grid">
            {products.map((product, index) => {
              const stockStatus = getStockStatus(product);
              const stockPercentage = Math.min(100, (product.quantity / (product.minStockLevel * 3)) * 100);
              
              return (
                <div 
                  key={product._id}
                  className="stock-card"
                  style={{ animationDelay: `${index * 0.03}s` }}
                >
                  <div className="stock-card-header">
                    <h4>{product.name}</h4>
                    <span 
                      className="stock-status-badge"
                      style={{ 
                        backgroundColor: stockStatus.bg,
                        color: stockStatus.color
                      }}
                    >
                      {stockStatus.label}
                    </span>
                  </div>
                  <p className="stock-category">{product.category}</p>
                  
                  <div className="stock-progress">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ 
                          width: `${stockPercentage}%`,
                          backgroundColor: stockStatus.color
                        }}
                      />
                    </div>
                    <div className="stock-numbers">
                      <span>{product.quantity} units</span>
                      <span>Min: {product.minStockLevel}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Sales History Modal */}
      {showHistoryModal && (
        <div className="modal-overlay" onClick={() => setShowHistoryModal(false)}>
          <div className="modal history-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">
                <BarChart3 size={24} />
                <h3>Sales History</h3>
              </div>
              <button className="modal-close" onClick={() => setShowHistoryModal(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="modal-body">
              {salesHistory.length === 0 ? (
                <div className="empty-history">
                  <FileText size={48} />
                  <p>No sales history found</p>
                </div>
              ) : (
                <div className="history-list">
                  {salesHistory.slice(0, 50).map((order, index) => (
                    <div 
                      key={order._id} 
                      className="history-item"
                    >
                      <div className="history-icon">
                        <Receipt size={20} />
                      </div>
                      <div className="history-details">
                        <div className="history-main">
                          <span className="order-id">{order.orderId}</span>
                          <span className="order-amount">Rs {order.totalAmount?.toFixed(2)}</span>
                        </div>
                        <div className="history-meta">
                          <span><User size={14} /> {order.customerName}</span>
                          <span><Package size={14} /> {order.items?.length || 0} items</span>
                          <span><Calendar size={14} /> {new Date(order.orderDate).toLocaleDateString()}</span>
                          <span><Clock size={14} /> {new Date(order.orderDate).toLocaleTimeString()}</span>
                        </div>
                      </div>
                      <button 
                        className="return-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setReturnOrderId(order.orderId);
                          setShowHistoryModal(false);
                          setActiveTab('returns');
                          setTimeout(() => handleCreateReturn(), 100);
                        }}
                        title="Process Return"
                      >
                        <RotateCcw size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Return Modal */}
      {showReturnModal && (
        <div className="modal-overlay" onClick={() => setShowReturnModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Quick Return</h3>
              <button className="modal-close" onClick={() => setShowReturnModal(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="modal-body">
              <p>Return modal content here</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalesBilling;

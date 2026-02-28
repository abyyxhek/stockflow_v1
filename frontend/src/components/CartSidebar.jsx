import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, MapPin, Truck, CheckCircle, Clock, Package, Home, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

// ─── Indian States and Cities Data ─────────────────────────────────────────────
const INDIAN_STATES = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir',
    'Ladakh', 'Puducherry', 'Chandigarh', 'Andaman and Nicobar Islands',
    'Dadra and Nagar Haveli', 'Daman and Diu', 'Lakshadweep'
];

const CITIES_BY_STATE = {
    'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Aurangabad', 'Solapur', 'Kolhapur', 'Sangli', 'Amravati', 'Palghar', 'Jalgaon', 'Ahmednagar', 'Akola', 'Latur', 'Dhule', 'Chandrapur', 'Parbhani', 'Panvel', 'Navi Mumbai'],
    'Delhi': ['New Delhi', 'Delhi', 'North Delhi', 'South Delhi', 'East Delhi', 'West Delhi', 'Central Delhi'],
    'Karnataka': ['Bengaluru', 'Mysore', 'Mangalore', 'Hubli', 'Dharwad', 'Belgaum', 'Bellary', 'Tumkur', 'Shimoga', 'Udupi'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Vellore', 'Erode', 'Tiruppur', 'Nagercoil'],
    'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Junagadh', 'Gandhinagar', 'Anand', 'Morbi'],
    'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri', 'Murshidabad', 'Bardhaman', 'Malda', 'Kharagpur', 'Haldia'],
    'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Allahabad', 'Meerut', 'Aligarh', 'Bareilly', 'Moradabad', 'Saharanpur'],
    'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar', 'Dewas', 'Satna', 'Ratlam', 'Rewa'],
    'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Bikaner', 'Ajmer', 'Pilani', 'Bharatpur', 'Sikar', 'Pali'],
    'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Palakkad', 'Malappuram', 'Kannur', 'Alappuzha', 'Kottayam'],
    'Telangana': ['Hyderabad', 'Warangal', 'Karimnagar', 'Khammam', 'Ramagundam', 'Secunderabad', 'Nizamabad', 'Mahbubnagar', 'Siddipet', 'Miryalguda'],
    'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Rajahmundry', 'Tirupati', 'Kadapa', 'Anantapur', 'Ongole'],
    'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Hoshiarpur', 'Mohali', 'Firozpur', 'Kapurthala', 'Moga'],
    'Haryana': ['Gurgaon', 'Faridabad', 'Panipat', 'Karnal', 'Rohtak', 'Hisar', 'Sonipat', 'Ambala', 'Yamunanagar', 'Panchkula'],
    'Bihar': ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur', 'Darbhanga', 'Arrah', 'Bihar Sharif', 'Purnia', 'Katihar', 'Siwan'],
    'Odisha': ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Berhampur', 'Sambalpur', 'Puri', 'Balasore', 'Bhadrak', 'Barbil', 'Jharsuguda'],
    'Chhattisgarh': ['Raipur', 'Bhilai', 'Bilaspur', 'Durg', 'Rajnandgaon', 'Jagdalpur', 'Ambikapur', 'Mahasamund', 'Dhamtari', 'Kawardha'],
    'Jharkhand': ['Jamshedpur', 'Dhanbad', 'Ranchi', 'Bokaro Steel City', 'Deoghar', 'Hazaribagh', 'Giridih', 'Ramgarh', 'Phusro', 'Jhumri Telaiya'],
    'Uttarakhand': ['Dehradun', 'Haridwar', 'Roorkee', 'Haldwani', 'Rudrapur', 'Kashipur', 'Rishikesh', 'Nainital', 'Almora', 'Kotdwar'],
    'Assam': ['Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat', 'Tezpur', 'Bongaigaon', 'Dhubri', 'Goalpara', 'Nagaon', 'Tinsukia'],
    'Other': ['Other']
};

const getCitiesForState = (state) => {
    return CITIES_BY_STATE[state] || CITIES_BY_STATE['Other'] || ['Select City'];
};

const CartSidebar = () => {
  const { 
    cart, 
    showCart, 
    setShowCart, 
    removeFromCart, 
    updateCartQuantity, 
    clearCart,
    getCartTotal,
    getCartItemCount,
    deliveryAddress,
    setDeliveryAddress,
    placeOrder,
    orders
  } = useCart();

  const [showAddressForm, setShowAddressForm] = useState(!deliveryAddress);
  const [showOrders, setShowOrders] = useState(false);
  const [addressData, setAddressData] = useState({
    name: deliveryAddress?.name || '',
    street: deliveryAddress?.street || '',
    city: deliveryAddress?.city || '',
    state: deliveryAddress?.state || '',
    zipCode: deliveryAddress?.zipCode || '',
    phone: deliveryAddress?.phone || ''
  });
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [availableCities, setAvailableCities] = useState(getCitiesForState(deliveryAddress?.state || ''));

  // Handle state change - update available cities
  const handleStateChange = (newState) => {
    setAddressData({ ...addressData, state: newState, city: '' });
    setAvailableCities(getCitiesForState(newState));
  };

  const handleSaveAddress = () => {
    if (!addressData.name || !addressData.street || !addressData.city || !addressData.phone) {
      alert('Please fill in all required fields');
      return;
    }
    setDeliveryAddress(addressData);
    setShowAddressForm(false);
  };

  const handlePlaceOrder = async () => {
    if (!deliveryAddress) {
      setShowAddressForm(true);
      alert('Please add a delivery address first');
      return;
    }
    if (cart.length === 0) {
      alert('Your cart is empty');
      return;
    }
    
    const order = await placeOrder();
    if (order) {
      setOrderPlaced(order);
      setShowOrders(true);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return '#22c55e';
      case 'Out for Delivery': return '#f59e0b';
      case 'Shipped': return '#3b82f6';
      case 'Processing': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  if (!showCart) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        onClick={() => setShowCart(false)}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(4px)',
          zIndex: 999
        }}
      />

      {/* Cart Sidebar */}
      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        width: 420,
        maxWidth: '100%',
        height: '100vh',
        background: 'var(--card-bg)',
        boxShadow: '-8px 0 32px rgba(0, 0, 0, 0.3)',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        borderLeft: '1px solid var(--border-color)'
      }}>
        {/* Header */}
        <div style={{ 
          padding: '20px 24px', 
          borderBottom: '1px solid var(--border-color)',
          background: 'var(--bg-color)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <ShoppingCart size={20} color="white" />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                {showOrders ? 'My Orders' : 'Shopping Cart'}
              </h2>
              {!showOrders && getCartItemCount() > 0 && (
                <span style={{ 
                  color: 'var(--text-secondary)', 
                  fontSize: '0.85rem' 
                }}>
                  {getCartItemCount()} items in cart
                </span>
              )}
            </div>
          </div>
          <button 
            onClick={() => setShowCart(false)}
            style={{ 
              background: 'var(--bg-color)', 
              border: '1px solid var(--border-color)', 
              cursor: 'pointer', 
              padding: 8,
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              position: 'absolute',
              right: 20,
              top: 20
            }}
          >
            <X size={20} color="var(--text-primary)" />
          </button>
        </div>

        {/* Tabs */}
        <div style={{ 
          display: 'flex', 
          borderBottom: '1px solid var(--border-color)',
          padding: '0 20px'
        }}>
          <button
            onClick={() => setShowOrders(false)}
            style={{
              padding: '12px 16px',
              border: 'none',
              background: !showOrders ? 'var(--primary-color)' : 'transparent',
              color: !showOrders ? 'white' : 'var(--text-secondary)',
              cursor: 'pointer',
              fontWeight: 500,
              borderRadius: '8px 8px 0 0',
              marginBottom: -1,
              borderBottom: !showOrders ? '2px solid var(--primary-color)' : 'none'
            }}
          >
            Cart
          </button>
          <button
            onClick={() => setShowOrders(true)}
            style={{
              padding: '12px 16px',
              border: 'none',
              background: showOrders ? 'var(--primary-color)' : 'transparent',
              color: showOrders ? 'white' : 'var(--text-secondary)',
              cursor: 'pointer',
              fontWeight: 500,
              borderRadius: '8px 8px 0 0',
              marginBottom: -1,
              borderBottom: showOrders ? '2px solid var(--primary-color)' : 'none'
            }}
          >
            My Orders
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: 'auto', padding: 16 }}>
          {showOrders ? (
            // Orders List
            orders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-secondary)' }}>
                <Package size={48} style={{ opacity: 0.5, marginBottom: 16 }} />
                <p>No orders yet</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {orders.map((order) => (
                  <div 
                    key={order.orderId}
                    style={{ 
                      background: 'var(--bg-color)', 
                      borderRadius: 12, 
                      padding: 16,
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    {/* Order Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                      <div>
                        <span style={{ fontWeight: 600 }}>Order #{order.orderId}</span>
                        <span style={{ 
                          marginLeft: 8, 
                          padding: '2px 8px', 
                          borderRadius: 4, 
                          background: getStatusColor(order.status),
                          color: 'white',
                          fontSize: '0.75rem'
                        }}>
                          {order.status}
                        </span>
                      </div>
                      <span style={{ fontWeight: 600, color: 'var(--primary-color)' }}>
                        Rs {order.total?.toFixed(2)}
                      </span>
                    </div>

                    {/* Delivery Address */}
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
                      <MapPin size={14} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                      {order.deliveryAddress?.name}, {order.deliveryAddress?.street}, {order.deliveryAddress?.city}
                    </div>

                    {/* Timeline */}
                    <div style={{ marginTop: 12 }}>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        position: 'relative',
                        marginBottom: 8
                      }}>
                        {order.timeline.map((item, index) => (
                          <div key={item.status} style={{ textAlign: 'center', flex: 1 }}>
                            <div style={{
                              width: 24,
                              height: 24,
                              borderRadius: '50%',
                              background: item.completed ? getStatusColor(order.status) : 'var(--border-color)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              margin: '0 auto 4px'
                            }}>
                              {item.completed ? <CheckCircle size={14} color="white" /> : <Clock size={12} color="var(--text-secondary)" />}
                            </div>
                            <span style={{ fontSize: '0.65rem', color: item.completed ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                              {item.status.split(' ')[0]}
                            </span>
                          </div>
                        ))}
                        {/* Progress Line */}
                        <div style={{
                          position: 'absolute',
                          top: 12,
                          left: '10%',
                          right: '10%',
                          height: 2,
                          background: 'var(--border-color)',
                          zIndex: -1
                        }} />
                      </div>
                    </div>

                    {/* Items */}
                    <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border-color)' }}>
                      {order.items?.map((item, idx) => (
                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: 4 }}>
                          <span>{item.quantity} x {item.name}</span>
                          <span>Rs {(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : showAddressForm ? (
            // Address Form
            <div>
              <h3 style={{ margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={20} /> Delivery Address
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div>
                  <label style={{ display: 'block', marginBottom: 4, fontSize: '0.9rem', fontWeight: 500 }}>Full Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={addressData.name}
                    onChange={(e) => setAddressData({ ...addressData, name: e.target.value })}
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: 4, fontSize: '0.9rem', fontWeight: 500 }}>Street Address *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={addressData.street}
                    onChange={(e) => setAddressData({ ...addressData, street: e.target.value })}
                    placeholder="Enter street address"
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: 4, fontSize: '0.9rem', fontWeight: 500 }}>State *</label>
                    <select
                      className="form-control"
                      value={addressData.state}
                      onChange={(e) => handleStateChange(e.target.value)}
                      style={{ cursor: 'pointer' }}
                    >
                      <option value="">Select State</option>
                      {INDIAN_STATES.map(state => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 4, fontSize: '0.9rem', fontWeight: 500 }}>City *</label>
                    <select
                      className="form-control"
                      value={addressData.city}
                      onChange={(e) => setAddressData({ ...addressData, city: e.target.value })}
                      style={{ cursor: 'pointer' }}
                      disabled={!addressData.state}
                    >
                      <option value="">{addressData.state ? 'Select City' : 'Select State first'}</option>
                      {availableCities.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: 4, fontSize: '0.9rem', fontWeight: 500 }}>Zip Code</label>
                    <input
                      type="text"
                      className="form-control"
                      value={addressData.zipCode}
                      onChange={(e) => setAddressData({ ...addressData, zipCode: e.target.value })}
                      placeholder="Zip Code"
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 4, fontSize: '0.9rem', fontWeight: 500 }}>Phone *</label>
                    <input
                      type="tel"
                      className="form-control"
                      value={addressData.phone}
                      onChange={(e) => setAddressData({ ...addressData, phone: e.target.value })}
                      placeholder="Phone number"
                    />
                  </div>
                </div>
                <button 
                  className="btn btn-primary" 
                  onClick={handleSaveAddress}
                  style={{ marginTop: 8 }}
                >
                  Save Address
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            // Empty Cart
            <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-secondary)' }}>
              <Package size={48} style={{ opacity: 0.5, marginBottom: 16 }} />
              <p>Your cart is empty</p>
              <button 
                className="btn btn-primary" 
                onClick={() => setShowCart(false)}
                style={{ marginTop: 16 }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            // Cart Items
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Saved Address */}
              {deliveryAddress && (
                <div style={{ 
                  background: 'var(--bg-color)', 
                  borderRadius: 8, 
                  padding: 12,
                  border: '1px solid var(--border-color)',
                  marginBottom: 8
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Home size={16} /> Delivery Address
                    </span>
                    <button 
                      onClick={() => setShowAddressForm(true)}
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: 'var(--primary-color)', 
                        cursor: 'pointer',
                        fontSize: '0.85rem'
                      }}
                    >
                      Edit
                    </button>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <div>{deliveryAddress.name}</div>
                    <div>{deliveryAddress.street}</div>
                    <div>{deliveryAddress.city}, {deliveryAddress.state} {deliveryAddress.zipCode}</div>
                    <div>{deliveryAddress.phone}</div>
                  </div>
                </div>
              )}

              {cart.map((item) => (
                <div 
                  key={item._id}
                  style={{ 
                    background: 'var(--bg-color)', 
                    borderRadius: 8, 
                    padding: 12,
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    {item.image ? (
                      <img 
                        src={item.image} 
                        alt={item.name}
                        style={{
                          width: 50,
                          height: 50,
                          objectFit: 'cover',
                          borderRadius: 6,
                          marginRight: 12
                        }}
                      />
                    ) : (
                      <div style={{
                        width: 50,
                        height: 50,
                        background: 'var(--border-color)',
                        borderRadius: 6,
                        marginRight: 12,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Package size={24} color="var(--text-secondary)" />
                      </div>
                    )}
                    <div style={{ flex: 1 }}>
                      <h4 style={{ margin: '0 0 4px', fontSize: '1rem', color: 'var(--text-primary)' }}>{item.name}</h4>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Rs {item.price?.toFixed(2)} each</span>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item._id)}
                      title="Remove from cart"
                      style={{ 
                        background: '#fef2f2', 
                        border: '1px solid #fecaca', 
                        cursor: 'pointer', 
                        color: '#dc2626',
                        padding: 8,
                        borderRadius: 8,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s'
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <button 
                        onClick={() => updateCartQuantity(item._id, item.quantity - 1)}
                        style={{ 
                          width: 28, 
                          height: 28,
                          borderRadius: 4,
                          border: '1px solid var(--border-color)',
                          background: 'var(--card-bg)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <Minus size={14} />
                      </button>
                      <span style={{ fontWeight: 600, minWidth: 24, textAlign: 'center' }}>{item.quantity}</span>
                      <button 
                        onClick={() => updateCartQuantity(item._id, item.quantity + 1)}
                        style={{ 
                          width: 28, 
                          height: 28,
                          borderRadius: 4,
                          border: '1px solid var(--border-color)',
                          background: 'var(--card-bg)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span style={{ fontWeight: 600 }}>Rs {(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {!showOrders && cart.length > 0 && (
          <div style={{ 
            padding: 20, 
            borderTop: '1px solid var(--border-color)',
            background: 'var(--bg-color)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>Total:</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary-color)' }}>Rs {getCartTotal().toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button 
                className="btn btn-secondary" 
                onClick={clearCart}
                style={{ flex: 1, background: 'var(--bg-color)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              >
                Clear Cart
              </button>
              <button 
                className="btn btn-primary" 
                onClick={handlePlaceOrder}
                style={{ 
                  flex: 2, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: 8,
                  background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                  border: 'none',
                  boxShadow: '0 4px 12px rgba(34, 197, 94, 0.4)'
                }}
              >
                <Truck size={18} />
                Place Order
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Package, MapPin, CreditCard, Truck, CheckCircle, X, ArrowLeft, ArrowRight, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';

// Indian states for address
const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir'
];

const CITIES_BY_STATE = {
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Aurangabad', 'Kolhapur', 'Solapur', 'Latur', 'Ahmednagar'],
  'Delhi': ['New Delhi', 'North Delhi', 'South Delhi', 'East Delhi', 'West Delhi', 'Central Delhi'],
  'Karnataka': ['Bengaluru', 'Mysore', 'Mangalore', 'Hubli', 'Dharwad', 'Belgaum', 'Bellary', 'Tumkur'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Vellore'],
  'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Gandhinagar'],
  'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri', 'Murshidabad', 'Bardhaman'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Allahabad', 'Meerut', 'Aligarh', 'Bareilly'],
  'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar', 'Dewas'],
  'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Bikaner', 'Ajmer', 'Bharatpur'],
  'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Palakkad'],
  'Telangana': ['Hyderabad', 'Warangal', 'Karimnagar', 'Khammam', 'Secunderabad', 'Nizamabad'],
  'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Rajahmundry'],
  'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Hoshiarpur'],
  'Haryana': ['Gurgaon', 'Faridabad', 'Panipat', 'Karnal', 'Rohtak', 'Hisar', 'Sonipat'],
  'Other': ['Other']
};

const Checkout = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cart, removeFromCart, updateCartQuantity, getCartTotal, getCartItemCount, deliveryAddress, setDeliveryAddress, placeOrder, clearCart } = useCart();
  
  const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Confirm
  const [address, setAddress] = useState({
    name: deliveryAddress?.name || '',
    phone: deliveryAddress?.phone || '',
    street: deliveryAddress?.street || '',
    city: deliveryAddress?.city || '',
    state: deliveryAddress?.state || '',
    zipCode: deliveryAddress?.zipCode || ''
  });
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [razorpayOrderId, setRazorpayOrderId] = useState(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const cartItemCount = getCartItemCount();
  const cartTotal = getCartTotal();
  const tax = cartTotal * 0.18; // 18% tax
  const shipping = cartTotal > 500 ? 0 : 50; // Free shipping above 500
  const finalTotal = cartTotal + tax + shipping;

  const availableCities = address.state ? (CITIES_BY_STATE[address.state] || CITIES_BY_STATE['Other']) : [];

  // Redirect if cart is empty and not placing order
  useEffect(() => {
    if (cart.length === 0 && !orderPlaced) {
      navigate('/customer');
    }
  }, [cart, orderPlaced, navigate]);

  const validateAddress = () => {
    const newErrors = {};
    if (!address.name.trim()) newErrors.name = 'Name is required';
    if (!address.phone.trim()) newErrors.phone = 'Phone is required';
    if (!address.street.trim()) newErrors.street = 'Address is required';
    if (!address.city) newErrors.city = 'City is required';
    if (!address.state) newErrors.state = 'State is required';
    if (!address.zipCode.trim()) newErrors.zipCode = 'PIN code is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddressSubmit = () => {
    if (validateAddress()) {
      setDeliveryAddress(address);
      setStep(2);
    }
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      // If Razorpay payment, handle it differently
      if (paymentMethod === 'razorpay') {
        await handleRazorpayPayment();
        return;
      }
      
      const order = await placeOrder(paymentMethod);
      if (order) {
        setOrderDetails(order);
        setOrderPlaced(true);
        setStep(3);
      }
    } catch (error) {
      console.error('Error placing order:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle Razorpay Payment
  const handleRazorpayPayment = async () => {
    try {
      // 1. Create order on backend
      const orderRes = await API.post('/payment/create-order', {
        amount: finalTotal,
        currency: 'INR',
        receipt: `order_${Date.now()}`
      });

      const { orderId, keyId } = orderRes.data;
      setRazorpayOrderId(orderId);

      // 2. Open Razorpay checkout
      const options = {
        key: keyId,
        amount: finalTotal * 100, // Razorpay expects amount in paise
        currency: 'INR',
        name: 'StockFlow',
        description: 'Order Payment',
        order_id: orderId,
        handler: async (response) => {
          // 3. Verify payment on backend
          try {
            const verifyRes = await API.post('/payment/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });

            if (verifyRes.data.verified) {
              // 4. Place order with payment verified
              const order = await placeOrder('razorpay', {
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id
              });
              
              if (order) {
                setOrderDetails(order);
                setOrderPlaced(true);
                setStep(3);
              }
            }
          } catch (verifyError) {
            console.error('Payment verification failed:', verifyError);
            alert('Payment verification failed. Please contact support.');
          }
        },
        prefill: {
          name: address.name,
          contact: address.phone
        },
        theme: {
          color: '#8b5cf6'
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();

      razorpay.on('payment.failed', (response) => {
        console.error('Payment failed:', response.error);
        alert(`Payment failed: ${response.error.description}`);
        setLoading(false);
      });
    } catch (error) {
      console.error('Error initiating payment:', error);
      alert('Failed to initiate payment. Please try again.');
      setLoading(false);
    }
  };

  const handleContinueShopping = () => {
    navigate('/customer');
  };

  // Theme colors - StockFlow Brand
  const theme = {
    primary: '#8b5cf6',
    primaryHover: '#7c3aed',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    text: '#1e293b',
    textSecondary: '#64748b',
    border: '#e2e8f0',
    bg: '#f8fafc'
  };

  if (orderPlaced && step === 3) {
    return (
      <div style={{ minHeight: '100vh', background: theme.bg, padding: '40px 20px' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{
            background: 'white',
            borderRadius: 16,
            padding: '40px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
          }}>
            <div style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: theme.success + '20',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px'
            }}>
              <CheckCircle size={48} color={theme.success} />
            </div>
            <h1 style={{ margin: '0 0 16px', fontSize: '1.8rem', color: theme.text }}>Order Placed Successfully!</h1>
            <p style={{ color: theme.textSecondary, marginBottom: 24 }}>
              Thank you for your order. Your order ID is <strong>{orderDetails?.orderId}</strong>
            </p>
            <div style={{
              background: theme.bg,
              borderRadius: 8,
              padding: 16,
              marginBottom: 24,
              textAlign: 'left'
            }}>
              <h3 style={{ margin: '0 0 12px', fontSize: '1rem' }}>Order Summary</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>Items ({cartItemCount})</span>
                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>Tax (18%)</span>
                <span>₹{tax.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem', paddingTop: 8, borderTop: `1px solid ${theme.border}` }}>
                <span>Total</span>
                <span>₹{finalTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <button
              onClick={handleContinueShopping}
              style={{
                padding: '14px 32px',
                background: theme.primary,
                color: 'white',
                border: 'none',
                borderRadius: 8,
                fontSize: '1rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: theme.bg }}>
      {/* Header */}
      <header style={{ 
        background: 'linear-gradient(to right, #1e1b4b, #4c1d95)',
        padding: '16px 20px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div 
            onClick={() => navigate('/customer')}
            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}
          >
            <span style={{ fontSize: '1.4rem', fontWeight: 900, color: 'white', fontStyle: 'italic' }}>
              Stock<span style={{ color: theme.primary }}>Flow</span>
            </span>
          </div>
          <div style={{ color: 'white', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '0.9rem' }}>Checkout</span>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        {/* Progress Steps */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 40 }}>
          {['Address', 'Payment', 'Confirm'].map((label, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: step > index + 1 ? theme.success : step === index + 1 ? theme.primary : '#e2e8f0',
                color: step > index + 1 || step === index + 1 ? 'white' : '#94a3b8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
                fontSize: '0.9rem'
              }}>
                {step > index + 1 ? <CheckCircle size={20} /> : index + 1}
              </div>
              <span style={{ 
                marginLeft: 8, 
                color: step === index + 1 ? theme.text : theme.textSecondary,
                fontWeight: step === index + 1 ? 600 : 400
              }}>
                {label}
              </span>
              {index < 2 && (
                <div style={{ 
                  width: 60, 
                  height: 2, 
                  background: step > index + 1 ? theme.success : '#e2e8f0',
                  margin: '0 16px'
                }} />
              )}
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: 32 }}>
          {/* Left Column - Form */}
          <div>
            {/* Address Form */}
            <div style={{
              background: 'white',
              borderRadius: 12,
              padding: 24,
              marginBottom: 24,
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
            }}>
              <h2 style={{ margin: '0 0 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <MapPin size={24} color={theme.primary} />
                Delivery Address
              </h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={{ display: 'block', marginBottom: 6, fontSize: '0.9rem', fontWeight: 500 }}>Full Name</label>
                  <input
                    type="text"
                    value={address.name}
                    onChange={(e) => setAddress({ ...address, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: `1px solid ${errors.name ? theme.danger : theme.border}`,
                      borderRadius: 8,
                      fontSize: '1rem'
                    }}
                    placeholder="Enter your full name"
                  />
                  {errors.name && <span style={{ color: theme.danger, fontSize: '0.8rem' }}>{errors.name}</span>}
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: 6, fontSize: '0.9rem', fontWeight: 500 }}>Phone Number</label>
                  <input
                    type="tel"
                    value={address.phone}
                    onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: `1px solid ${errors.phone ? theme.danger : theme.border}`,
                      borderRadius: 8,
                      fontSize: '1rem'
                    }}
                    placeholder="Enter phone number"
                  />
                  {errors.phone && <span style={{ color: theme.danger, fontSize: '0.8rem' }}>{errors.phone}</span>}
                </div>
                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'block', marginBottom: 6, fontSize: '0.9rem', fontWeight: 500 }}>Street Address</label>
                  <input
                    type="text"
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: `1px solid ${errors.street ? theme.danger : theme.border}`,
                      borderRadius: 8,
                      fontSize: '1rem'
                    }}
                    placeholder="House No., Building Name, Street Area"
                  />
                  {errors.street && <span style={{ color: theme.danger, fontSize: '0.8rem' }}>{errors.street}</span>}
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: 6, fontSize: '0.9rem', fontWeight: 500 }}>State</label>
                  <select
                    value={address.state}
                    onChange={(e) => setAddress({ ...address, state: e.target.value, city: '' })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: `1px solid ${errors.state ? theme.danger : theme.border}`,
                      borderRadius: 8,
                      fontSize: '1rem',
                      background: 'white'
                    }}
                  >
                    <option value="">Select State</option>
                    {INDIAN_STATES.map(state => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                  {errors.state && <span style={{ color: theme.danger, fontSize: '0.8rem' }}>{errors.state}</span>}
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: 6, fontSize: '0.9rem', fontWeight: 500 }}>City</label>
                  <select
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: `1px solid ${errors.city ? theme.danger : theme.border}`,
                      borderRadius: 8,
                      fontSize: '1rem',
                      background: 'white'
                    }}
                    disabled={!address.state}
                  >
                    <option value="">Select City</option>
                    {availableCities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                  {errors.city && <span style={{ color: theme.danger, fontSize: '0.8rem' }}>{errors.city}</span>}
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: 6, fontSize: '0.9rem', fontWeight: 500 }}>PIN Code</label>
                  <input
                    type="text"
                    value={address.zipCode}
                    onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: `1px solid ${errors.zipCode ? theme.danger : theme.border}`,
                      borderRadius: 8,
                      fontSize: '1rem'
                    }}
                    placeholder="Enter PIN code"
                  />
                  {errors.zipCode && <span style={{ color: theme.danger, fontSize: '0.8rem' }}>{errors.zipCode}</span>}
                </div>
              </div>

              {step === 1 && (
                <button
                  onClick={handleAddressSubmit}
                  style={{
                    marginTop: 20,
                    padding: '14px 32px',
                    background: theme.primary,
                    color: 'white',
                    border: 'none',
                    borderRadius: 8,
                    fontSize: '1rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8
                  }}
                >
                  Continue to Payment <ArrowRight size={20} />
                </button>
              )}
            </div>

            {/* Payment Method */}
            {step >= 2 && (
              <div style={{
                background: 'white',
                borderRadius: 12,
                padding: 24,
                boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
              }}>
                <h2 style={{ margin: '0 0 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <CreditCard size={24} color={theme.primary} />
                  Payment Method
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    { id: 'razorpay', label: 'Online Payment (Razorpay)', desc: 'Pay securely via UPI, Cards, Wallets' },
                    { id: 'cash', label: 'Cash on Delivery', desc: 'Pay when you receive your order' }
                  ].map((method) => (
                    <label
                      key={method.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: 16,
                        border: `2px solid ${paymentMethod === method.id ? theme.primary : theme.border}`,
                        borderRadius: 8,
                        cursor: 'pointer',
                        background: paymentMethod === method.id ? theme.primary + '10' : 'white'
                      }}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={paymentMethod === method.id}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        style={{ width: 20, height: 20 }}
                      />
                      <div>
                        <div style={{ fontWeight: 600 }}>{method.label}</div>
                        <div style={{ fontSize: '0.85rem', color: theme.textSecondary }}>{method.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                  <button
                    onClick={() => setStep(1)}
                    style={{
                      padding: '14px 24px',
                      background: 'white',
                      color: theme.text,
                      border: `1px solid ${theme.border}`,
                      borderRadius: 8,
                      fontSize: '1rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8
                    }}
                  >
                    <ArrowLeft size={20} /> Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    style={{
                      flex: 1,
                      padding: '14px 32px',
                      background: loading ? '#ccc' : theme.primary,
                      color: 'white',
                      border: 'none',
                      borderRadius: 8,
                      fontSize: '1rem',
                      fontWeight: 600,
                      cursor: loading ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {loading ? 'Placing Order...' : `Place Order - ₹${finalTotal.toLocaleString('en-IN')}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div>
            <div style={{
              background: 'white',
              borderRadius: 12,
              padding: 24,
              position: 'sticky',
              top: 20,
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
            }}>
              <h2 style={{ margin: '0 0 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <ShoppingCart size={24} color={theme.primary} />
                Order Summary
              </h2>

              {/* Cart Items */}
              <div style={{ maxHeight: '300px', overflow: 'auto', marginBottom: 16 }}>
                {cart.map((item) => (
                  <div key={item._id} style={{
                    display: 'flex',
                    gap: 12,
                    padding: '12px 0',
                    borderBottom: `1px solid ${theme.border}`
                  }}>
                    <div style={{
                      width: 60,
                      height: 60,
                      background: theme.bg,
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden'
                    }}>
                      {item.image ? (
                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                      ) : (
                        <Package size={24} color={theme.textSecondary} />
                      )}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 500, marginBottom: 4 }}>{item.name}</div>
                      <div style={{ fontSize: '0.85rem', color: theme.textSecondary }}>Qty: {item.quantity}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 600 }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</div>
                      <button
                        onClick={() => removeFromCart(item._id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: theme.danger,
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                          textDecoration: 'underline'
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Details */}
              <div style={{ borderTop: `1px solid ${theme.border}`, paddingTop: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: theme.textSecondary }}>Subtotal ({cartItemCount} items)</span>
                  <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: theme.textSecondary }}>Shipping</span>
                  <span style={{ color: shipping === 0 ? theme.success : theme.text }}>
                    {shipping === 0 ? 'Free' : `₹${shipping}`}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                  <span style={{ color: theme.textSecondary }}>Tax (18%)</span>
                  <span>₹{tax.toLocaleString('en-IN')}</span>
                </div>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  fontSize: '1.2rem', 
                  fontWeight: 700,
                  paddingTop: 12,
                  borderTop: `1px solid ${theme.border}`
                }}>
                  <span>Total</span>
                  <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;

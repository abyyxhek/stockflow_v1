import React, { useState, useEffect } from 'react';
import {
    ShoppingCart, Trash2, Plus, Minus, MapPin, Truck, CheckCircle,
    Clock, Package, ArrowLeft, CreditCard, Banknote, Smartphone,
    ChevronRight, ChevronDown, ChevronUp, Star, Tag, X,
    ShoppingBag, AlertCircle, RefreshCw, Eye, Filter, Search,
    PartyPopper, Gift, Heart
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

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

// ─── Step Indicator ────────────────────────────────────────────────────────────
const StepIndicator = ({ steps, currentStep }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 32, gap: 0 }}>
        {steps.map((step, index) => (
            <React.Fragment key={step.id}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                    <div style={{
                        width: 40, height: 40, borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 700, fontSize: '0.9rem',
                        background: currentStep > index
                            ? 'linear-gradient(135deg, #22c55e, #16a34a)'
                            : currentStep === index
                                ? 'linear-gradient(135deg, #4f46e5, #7c3aed)'
                                : 'var(--border-color)',
                        color: currentStep >= index ? 'white' : 'var(--text-secondary)',
                        boxShadow: currentStep === index ? '0 4px 12px rgba(79,70,229,0.4)' : 'none',
                        transition: 'all 0.3s ease'
                    }}>
                        {currentStep > index ? <CheckCircle size={18} /> : index + 1}
                    </div>
                    <span style={{
                        fontSize: '0.75rem', fontWeight: 600,
                        color: currentStep >= index ? 'var(--text-primary)' : 'var(--text-secondary)',
                        whiteSpace: 'nowrap'
                    }}>{step.label}</span>
                </div>
                {index < steps.length - 1 && (
                    <div style={{
                        flex: 1, height: 2, margin: '0 8px', marginBottom: 22,
                        background: currentStep > index
                            ? 'linear-gradient(90deg, #22c55e, #4f46e5)'
                            : 'var(--border-color)',
                        transition: 'all 0.3s ease'
                    }} />
                )}
            </React.Fragment>
        ))}
    </div>
);

// ─── Order Status Badge ─────────────────────────────────────────────────────────
const StatusBadge = ({ status }) => {
    const config = {
        'Processing': { bg: '#ede9fe', color: '#7c3aed', icon: <Clock size={12} /> },
        'Confirmed': { bg: '#dbeafe', color: '#2563eb', icon: <CheckCircle size={12} /> },
        'Shipped': { bg: '#e0f2fe', color: '#0284c7', icon: <Truck size={12} /> },
        'Out for Delivery': { bg: '#fef3c7', color: '#d97706', icon: <Truck size={12} /> },
        'Delivered': { bg: '#dcfce7', color: '#16a34a', icon: <CheckCircle size={12} /> },
        'Cancelled': { bg: '#fee2e2', color: '#dc2626', icon: <X size={12} /> },
    };
    const c = config[status] || { bg: '#f3f4f6', color: '#6b7280', icon: <Clock size={12} /> };
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 4,
            padding: '4px 10px', borderRadius: 100,
            background: c.bg, color: c.color,
            fontSize: '0.78rem', fontWeight: 700
        }}>
            {c.icon} {status}
        </span>
    );
};

// ─── Main Component ─────────────────────────────────────────────────────────────
const OrderPage = () => {
    const {
        cart, removeFromCart, updateCartQuantity, clearCart,
        getCartTotal, getCartItemCount,
        deliveryAddress, setDeliveryAddress,
        placeOrder, orders, updateOrderStatus, removeOrder, fetchCustomerOrders, requestReturn
    } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    // Fetch customer orders on mount for customer users
    useEffect(() => {
        const loadOrders = async () => {
            if (user && (user.role === 'Customer' || user.role === 'Admin')) {
                const customerId = user._id || user.id;
                if (customerId) {
                    try {
                        await fetchCustomerOrders(customerId);
                    } catch (error) {
                        console.error('Error loading orders:', error);
                    }
                }
            }
        };
        loadOrders();
    }, [user, fetchCustomerOrders]);

    // Handle return request
    const handleReturnRequest = (order) => {
        setSelectedOrderForReturn(order);
        setShowReturnModal(true);
    };

    // Submit return request
    const submitReturn = async () => {
        if (!returnReason.trim()) {
            alert('Please provide a reason for return');
            return;
        }
        
        const result = await requestReturn(selectedOrderForReturn.orderId, returnReason, selectedOrderForReturn.items);
        
        if (result.success) {
            alert(result.message);
            setShowReturnModal(false);
            setReturnReason('');
            setSelectedOrderForReturn(null);
            // Refresh orders
            if (user?.role === 'Customer') {
                fetchCustomerOrders(user._id);
            }
        } else {
            alert(result.message);
        }
    };

    // Tabs: 'cart' | 'checkout' | 'orders'
    const [activeTab, setActiveTab] = useState('cart');
    // Checkout steps: 0=Address, 1=Payment, 2=Review
    const [checkoutStep, setCheckoutStep] = useState(0);
    const [orderSuccess, setOrderSuccess] = useState(null);

    const [addressData, setAddressData] = useState({
        name: deliveryAddress?.name || '',
        street: deliveryAddress?.street || '',
        city: deliveryAddress?.city || '',
        state: deliveryAddress?.state || '',
        zipCode: deliveryAddress?.zipCode || '',
        phone: deliveryAddress?.phone || '',
        email: deliveryAddress?.email || ''
    });
    const [addressErrors, setAddressErrors] = useState({});
    const [availableCities, setAvailableCities] = useState(getCitiesForState(deliveryAddress?.state || ''));

    // Handle state change - update available cities
    const handleStateChange = (newState) => {
        setAddressData({ ...addressData, state: newState, city: '' });
        setAvailableCities(getCitiesForState(newState));
    };

    const [paymentMethod, setPaymentMethod] = useState('cod');
    const [cardData, setCardData] = useState({ number: '', name: '', expiry: '', cvv: '' });
    const [upiId, setUpiId] = useState('');

    const [orderFilter, setOrderFilter] = useState('all');
    const [orderSearch, setOrderSearch] = useState('');
    const [expandedOrder, setExpandedOrder] = useState(null);
    const [couponCode, setCouponCode] = useState('');
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [couponError, setCouponError] = useState('');
    const [showReturnModal, setShowReturnModal] = useState(false);
    const [selectedOrderForReturn, setSelectedOrderForReturn] = useState(null);
    const [returnReason, setReturnReason] = useState('');

    const COUPONS = { 'SAVE10': 10, 'FLAT50': 50, 'WELCOME20': 20 };

    const subtotal = getCartTotal();
    const shipping = subtotal > 500 ? 0 : 49;
    const discount = appliedCoupon ? (appliedCoupon.type === 'percent' ? subtotal * appliedCoupon.value / 100 : appliedCoupon.value) : 0;
    const total = subtotal + shipping - discount;

    const checkoutSteps = [
        { id: 'address', label: 'Address' },
        { id: 'payment', label: 'Payment' },
        { id: 'review', label: 'Review' }
    ];

    // ── Coupon ──────────────────────────────────────────────────────────────────
    const handleApplyCoupon = () => {
        const code = couponCode.trim().toUpperCase();
        if (COUPONS[code]) {
            const val = COUPONS[code];
            setAppliedCoupon({ code, type: val < 100 ? 'percent' : 'flat', value: val });
            setCouponError('');
        } else {
            setCouponError('Invalid coupon code');
            setAppliedCoupon(null);
        }
    };

    // ── Address Validation ──────────────────────────────────────────────────────
    const validateAddress = () => {
        const errors = {};
        if (!addressData.name.trim()) errors.name = 'Name is required';
        if (!addressData.street.trim()) errors.street = 'Street address is required';
        if (!addressData.city.trim()) errors.city = 'City is required';
        if (!addressData.state.trim()) errors.state = 'State is required';
        if (!addressData.zipCode.trim()) errors.zipCode = 'Zip code is required';
        if (!addressData.phone.trim()) errors.phone = 'Phone is required';
        else if (!/^\d{10}$/.test(addressData.phone.replace(/\D/g, ''))) errors.phone = 'Enter valid 10-digit phone';
        setAddressErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleNextStep = () => {
        if (checkoutStep === 0) {
            if (!validateAddress()) return;
            setDeliveryAddress(addressData);
        }
        setCheckoutStep(s => s + 1);
    };

    // ── Place Order ─────────────────────────────────────────────────────────────
    const handlePlaceOrder = async () => {
        const order = await placeOrder();
        if (order) {
            setOrderSuccess(order);
            setActiveTab('success');
            setCheckoutStep(0);
            setAppliedCoupon(null);
            setCouponCode('');
        }
    };

    // ── Filtered Orders ─────────────────────────────────────────────────────────
    const filteredOrders = orders.filter(o => {
        const matchStatus = orderFilter === 'all' || o.status === orderFilter;
        const matchSearch = !orderSearch || o.orderId.toLowerCase().includes(orderSearch.toLowerCase());
        return matchStatus && matchSearch;
    });

    // ── Helpers ─────────────────────────────────────────────────────────────────
    const formatDate = (iso) => {
        if (!iso) return '—';
        return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    };
    const formatTime = (iso) => {
        if (!iso) return '';
        return new Date(iso).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    };

    // ─────────────────────────────────────────────────────────────────────────────
    return (
        <div className="main-content" style={{ padding: '24px 32px', maxWidth: 1200, margin: '0 auto' }}>

            {/* ── Page Header ── */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <button
                        onClick={() => navigate(-1)}
                        style={{
                            width: 40, height: 40, borderRadius: 10,
                            background: 'var(--card-bg)', border: '1px solid var(--border-color)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', color: 'var(--text-primary)'
                        }}
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 10 }}>
                            <ShoppingBag size={28} color="#4f46e5" />
                            My Orders
                        </h1>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            Manage your cart and track your orders
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => navigate('/customer')}
                    style={{
                        display: 'flex', alignItems: 'center', gap: 8,
                        padding: '10px 20px', borderRadius: 10,
                        background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                        color: 'white', border: 'none', cursor: 'pointer',
                        fontWeight: 600, fontSize: '0.9rem',
                        boxShadow: '0 4px 12px rgba(79,70,229,0.3)'
                    }}
                >
                    <Package size={16} /> Browse Products
                </button>
            </div>

            {/* ── Tab Navigation ── */}
            {activeTab !== 'success' && (
                <div style={{
                    display: 'flex', gap: 4, marginBottom: 28,
                    background: 'var(--card-bg)', padding: 6, borderRadius: 14,
                    border: '1px solid var(--border-color)', width: 'fit-content'
                }}>
                    {[
                        { id: 'cart', label: 'Cart', icon: <ShoppingCart size={16} />, count: getCartItemCount() },
                        { id: 'checkout', label: 'Checkout', icon: <CreditCard size={16} />, count: null },
                        { id: 'orders', label: 'My Orders', icon: <Package size={16} />, count: orders.length }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => {
                                if (tab.id === 'checkout' && cart.length === 0) return;
                                setActiveTab(tab.id);
                                if (tab.id === 'checkout') setCheckoutStep(0);
                            }}
                            style={{
                                display: 'flex', alignItems: 'center', gap: 8,
                                padding: '10px 20px', borderRadius: 10, border: 'none',
                                background: activeTab === tab.id
                                    ? 'linear-gradient(135deg, #4f46e5, #7c3aed)'
                                    : 'transparent',
                                color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
                                fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer',
                                transition: 'all 0.2s',
                                opacity: tab.id === 'checkout' && cart.length === 0 ? 0.5 : 1
                            }}
                        >
                            {tab.icon}
                            {tab.label}
                            {tab.count !== null && tab.count > 0 && (
                                <span style={{
                                    background: activeTab === tab.id ? 'rgba(255,255,255,0.3)' : '#4f46e5',
                                    color: 'white', fontSize: '0.7rem', fontWeight: 700,
                                    padding: '2px 7px', borderRadius: 10
                                }}>{tab.count}</span>
                            )}
                        </button>
                    ))}
                </div>
            )}

            {/* ══════════════════════════════════════════════════════════════════ */}
            {/* CART TAB */}
            {/* ══════════════════════════════════════════════════════════════════ */}
            {activeTab === 'cart' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24, alignItems: 'start' }}>
                    {/* Cart Items */}
                    <div>
                        {cart.length === 0 ? (
                            <div style={{
                                padding: '80px 40px', textAlign: 'center',
                                background: 'var(--card-bg)', borderRadius: 16,
                                border: '2px dashed var(--border-color)'
                            }}>
                                <ShoppingCart size={72} style={{ opacity: 0.2, marginBottom: 16, color: 'var(--text-secondary)' }} />
                                <h3 style={{ margin: '0 0 8px', color: 'var(--text-primary)', fontSize: '1.3rem' }}>Your cart is empty</h3>
                                <p style={{ margin: '0 0 24px', color: 'var(--text-secondary)' }}>Add products to get started</p>
                                <button
                                    onClick={() => navigate('/customer')}
                                    style={{
                                        display: 'inline-flex', alignItems: 'center', gap: 8,
                                        padding: '12px 28px', borderRadius: 10,
                                        background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                        color: 'white', border: 'none', cursor: 'pointer',
                                        fontWeight: 600, fontSize: '0.95rem'
                                    }}
                                >
                                    <Package size={18} /> Browse Products
                                </button>
                            </div>
                        ) : (
                            <>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                                    <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                                        {getCartItemCount()} item{getCartItemCount() !== 1 ? 's' : ''} in cart
                                    </h2>
                                    <button
                                        onClick={clearCart}
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: 6,
                                            padding: '8px 14px', borderRadius: 8,
                                            background: '#fef2f2', border: '1px solid #fecaca',
                                            color: '#dc2626', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem'
                                        }}
                                    >
                                        <Trash2 size={14} /> Clear All
                                    </button>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                    {cart.map((item) => (
                                        <div key={item._id} style={{
                                            background: 'var(--card-bg)', padding: '18px 20px',
                                            borderRadius: 14, border: '1px solid var(--border-color)',
                                            display: 'flex', alignItems: 'center', gap: 16,
                                            transition: 'box-shadow 0.2s',
                                        }}>
                                            {/* Product Icon */}
                                            <div style={{
                                                width: 60, height: 60, borderRadius: 12,
                                                background: 'linear-gradient(135deg, #ede9fe, #ddd6fe)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                flexShrink: 0
                                            }}>
                                                <Package size={28} color="#7c3aed" />
                                            </div>

                                            {/* Info */}
                                            <div style={{ flex: 1, minWidth: 0 }}>
                                                <h3 style={{ margin: '0 0 4px', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                    {item.name}
                                                </h3>
                                                <p style={{ margin: '0 0 2px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                                                    {item.category || 'Product'}
                                                </p>
                                                <p style={{ margin: 0, color: '#4f46e5', fontWeight: 700, fontSize: '1rem' }}>
                                                    ₹{item.price?.toFixed(2)}
                                                </p>
                                            </div>

                                            {/* Quantity */}
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                                <button
                                                    onClick={() => updateCartQuantity(item._id, item.quantity - 1)}
                                                    style={{
                                                        width: 32, height: 32, borderRadius: 8,
                                                        border: '1px solid var(--border-color)',
                                                        background: 'var(--bg-primary)', cursor: 'pointer',
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                        color: 'var(--text-primary)'
                                                    }}
                                                ><Minus size={14} /></button>
                                                <span style={{ width: 32, textAlign: 'center', fontWeight: 700, fontSize: '1rem' }}>
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => updateCartQuantity(item._id, item.quantity + 1)}
                                                    style={{
                                                        width: 32, height: 32, borderRadius: 8,
                                                        border: '1px solid var(--border-color)',
                                                        background: 'var(--bg-primary)', cursor: 'pointer',
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                        color: 'var(--text-primary)'
                                                    }}
                                                ><Plus size={14} /></button>
                                            </div>

                                            {/* Subtotal & Remove */}
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginLeft: 8 }}>
                                                <span style={{ fontWeight: 800, fontSize: '1.1rem', color: '#4f46e5', minWidth: 90, textAlign: 'right' }}>
                                                    ₹{(item.price * item.quantity).toFixed(2)}
                                                </span>
                                                <button
                                                    onClick={() => removeFromCart(item._id)}
                                                    style={{
                                                        width: 34, height: 34, borderRadius: 8,
                                                        background: '#fef2f2', border: '1px solid #fecaca',
                                                        color: '#dc2626', cursor: 'pointer',
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                                                    }}
                                                ><Trash2 size={16} /></button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* Order Summary Sidebar */}
                    {cart.length > 0 && (
                        <div style={{
                            background: 'var(--card-bg)', borderRadius: 16,
                            border: '1px solid var(--border-color)', padding: 24,
                            position: 'sticky', top: 24
                        }}>
                            <h2 style={{ margin: '0 0 20px', fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                                Order Summary
                            </h2>

                            {/* Price Breakdown */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                                    <span>Subtotal ({getCartItemCount()} items)</span>
                                    <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>₹{subtotal.toFixed(2)}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                                    <span>Shipping</span>
                                    <span style={{ color: shipping === 0 ? '#22c55e' : 'var(--text-primary)', fontWeight: 600 }}>
                                        {shipping === 0 ? 'FREE' : `₹${shipping}`}
                                    </span>
                                </div>
                                {appliedCoupon && (
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', color: '#22c55e' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <Tag size={14} /> {appliedCoupon.code}
                                        </span>
                                        <span style={{ fontWeight: 600 }}>-₹{discount.toFixed(2)}</span>
                                    </div>
                                )}
                                {shipping === 0 && (
                                    <div style={{
                                        padding: '8px 12px', borderRadius: 8,
                                        background: '#dcfce7', color: '#16a34a',
                                        fontSize: '0.8rem', fontWeight: 600,
                                        display: 'flex', alignItems: 'center', gap: 6
                                    }}>
                                        <CheckCircle size={14} /> Free shipping on orders above ₹500!
                                    </div>
                                )}
                            </div>

                            {/* Coupon */}
                            <div style={{ marginBottom: 20 }}>
                                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 8 }}>
                                    <Tag size={14} style={{ marginRight: 4 }} /> Coupon Code
                                </label>
                                <div style={{ display: 'flex', gap: 8 }}>
                                    <input
                                        type="text"
                                        placeholder="Enter code"
                                        value={couponCode}
                                        onChange={e => { setCouponCode(e.target.value); setCouponError(''); }}
                                        className="form-control"
                                        style={{ flex: 1, fontSize: '0.9rem' }}
                                    />
                                    <button
                                        onClick={handleApplyCoupon}
                                        style={{
                                            padding: '8px 14px', borderRadius: 8,
                                            background: '#4f46e5', color: 'white',
                                            border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem'
                                        }}
                                    >Apply</button>
                                </div>
                                {couponError && <p style={{ margin: '6px 0 0', color: '#dc2626', fontSize: '0.8rem' }}>{couponError}</p>}
                                {appliedCoupon && (
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
                                        <p style={{ margin: 0, color: '#16a34a', fontSize: '0.8rem', fontWeight: 600 }}>
                                            ✓ Coupon applied!
                                        </p>
                                        <button onClick={() => { setAppliedCoupon(null); setCouponCode(''); }}
                                            style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', fontSize: '0.8rem' }}>
                                            Remove
                                        </button>
                                    </div>
                                )}
                                <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                                    Try: SAVE10, FLAT50, WELCOME20
                                </p>
                            </div>

                            {/* Total */}
                            <div style={{
                                borderTop: '2px solid var(--border-color)', paddingTop: 16, marginBottom: 20
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)' }}>Total</span>
                                    <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#4f46e5' }}>₹{total.toFixed(2)}</span>
                                </div>
                                <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    Inclusive of all taxes
                                </p>
                            </div>

                            <button
                                onClick={() => { setActiveTab('checkout'); setCheckoutStep(0); }}
                                style={{
                                    width: '100%', padding: '14px', borderRadius: 12,
                                    background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                    color: 'white', border: 'none', cursor: 'pointer',
                                    fontWeight: 700, fontSize: '1rem',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                    boxShadow: '0 4px 16px rgba(79,70,229,0.4)',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <CreditCard size={20} /> Proceed to Checkout
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* ══════════════════════════════════════════════════════════════════ */}
            {/* CHECKOUT TAB */}
            {/* ══════════════════════════════════════════════════════════════════ */}
            {activeTab === 'checkout' && (
                <div style={{ maxWidth: 800, margin: '0 auto' }}>
                    <StepIndicator steps={checkoutSteps} currentStep={checkoutStep} />

                    {/* Step 0: Address */}
                    {checkoutStep === 0 && (
                        <div style={{ background: 'var(--card-bg)', borderRadius: 16, border: '1px solid var(--border-color)', padding: 32 }}>
                            <h2 style={{ margin: '0 0 24px', fontSize: '1.3rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 10 }}>
                                <MapPin size={22} color="#4f46e5" /> Delivery Address
                            </h2>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                {/* Name */}
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label style={{ display: 'block', marginBottom: 6, fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Full Name *</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        value={addressData.name}
                                        onChange={e => setAddressData({ ...addressData, name: e.target.value })}
                                        className="form-control"
                                        style={{ borderColor: addressErrors.name ? '#dc2626' : undefined, fontSize: '0.95rem' }}
                                    />
                                    {addressErrors.name && (
                                        <p style={{ margin: '4px 0 0', color: '#dc2626', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <AlertCircle size={12} /> {addressErrors.name}
                                        </p>
                                    )}
                                </div>
                                {/* Phone */}
                                <div>
                                    <label style={{ display: 'block', marginBottom: 6, fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Phone Number *</label>
                                    <input
                                        type="tel"
                                        placeholder="9876543210"
                                        value={addressData.phone}
                                        onChange={e => setAddressData({ ...addressData, phone: e.target.value })}
                                        className="form-control"
                                        style={{ borderColor: addressErrors.phone ? '#dc2626' : undefined, fontSize: '0.95rem' }}
                                    />
                                    {addressErrors.phone && (
                                        <p style={{ margin: '4px 0 0', color: '#dc2626', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <AlertCircle size={12} /> {addressErrors.phone}
                                        </p>
                                    )}
                                </div>
                                {/* Email */}
                                <div>
                                    <label style={{ display: 'block', marginBottom: 6, fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Email (optional)</label>
                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        value={addressData.email}
                                        onChange={e => setAddressData({ ...addressData, email: e.target.value })}
                                        className="form-control"
                                        style={{ fontSize: '0.95rem' }}
                                    />
                                </div>
                                {/* Street */}
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label style={{ display: 'block', marginBottom: 6, fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Street Address *</label>
                                    <input
                                        type="text"
                                        placeholder="123 Main Street, Apt 4B"
                                        value={addressData.street}
                                        onChange={e => setAddressData({ ...addressData, street: e.target.value })}
                                        className="form-control"
                                        style={{ borderColor: addressErrors.street ? '#dc2626' : undefined, fontSize: '0.95rem' }}
                                    />
                                    {addressErrors.street && (
                                        <p style={{ margin: '4px 0 0', color: '#dc2626', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <AlertCircle size={12} /> {addressErrors.street}
                                        </p>
                                    )}
                                </div>
                                {/* State - Dropdown */}
                                <div>
                                    <label style={{ display: 'block', marginBottom: 6, fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>State *</label>
                                    <select
                                        value={addressData.state}
                                        onChange={e => handleStateChange(e.target.value)}
                                        className="form-control"
                                        style={{ borderColor: addressErrors.state ? '#dc2626' : undefined, fontSize: '0.95rem', cursor: 'pointer' }}
                                    >
                                        <option value="">Select State</option>
                                        {INDIAN_STATES.map(state => (
                                            <option key={state} value={state}>{state}</option>
                                        ))}
                                    </select>
                                    {addressErrors.state && (
                                        <p style={{ margin: '4px 0 0', color: '#dc2626', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <AlertCircle size={12} /> {addressErrors.state}
                                        </p>
                                    )}
                                </div>
                                {/* City - Dropdown */}
                                <div>
                                    <label style={{ display: 'block', marginBottom: 6, fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>City *</label>
                                    <select
                                        value={addressData.city}
                                        onChange={e => setAddressData({ ...addressData, city: e.target.value })}
                                        className="form-control"
                                        style={{ borderColor: addressErrors.city ? '#dc2626' : undefined, fontSize: '0.95rem', cursor: 'pointer' }}
                                        disabled={!addressData.state}
                                    >
                                        <option value="">{addressData.state ? 'Select City' : 'Select State first'}</option>
                                        {availableCities.map(city => (
                                            <option key={city} value={city}>{city}</option>
                                        ))}
                                    </select>
                                    {addressErrors.city && (
                                        <p style={{ margin: '4px 0 0', color: '#dc2626', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <AlertCircle size={12} /> {addressErrors.city}
                                        </p>
                                    )}
                                </div>
                                {/* ZIP Code */}
                                <div>
                                    <label style={{ display: 'block', marginBottom: 6, fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>PIN Code *</label>
                                    <input
                                        type="text"
                                        placeholder="400001"
                                        value={addressData.zipCode}
                                        onChange={e => setAddressData({ ...addressData, zipCode: e.target.value })}
                                        className="form-control"
                                        style={{ borderColor: addressErrors.zipCode ? '#dc2626' : undefined, fontSize: '0.95rem' }}
                                    />
                                    {addressErrors.zipCode && (
                                        <p style={{ margin: '4px 0 0', color: '#dc2626', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <AlertCircle size={12} /> {addressErrors.zipCode}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 28 }}>
                                <button
                                    onClick={handleNextStep}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 8,
                                        padding: '12px 28px', borderRadius: 10,
                                        background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                        color: 'white', border: 'none', cursor: 'pointer',
                                        fontWeight: 700, fontSize: '0.95rem',
                                        boxShadow: '0 4px 12px rgba(79,70,229,0.3)'
                                    }}
                                >
                                    Continue to Payment <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 1: Payment */}
                    {checkoutStep === 1 && (
                        <div style={{ background: 'var(--card-bg)', borderRadius: 16, border: '1px solid var(--border-color)', padding: 32 }}>
                            <h2 style={{ margin: '0 0 24px', fontSize: '1.3rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 10 }}>
                                <CreditCard size={22} color="#4f46e5" /> Payment Method
                            </h2>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
                                {[
                                    { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when your order arrives', icon: <Banknote size={22} color="#16a34a" /> },
                                    { id: 'card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay', icon: <CreditCard size={22} color="#2563eb" /> },
                                    { id: 'upi', label: 'UPI Payment', desc: 'GPay, PhonePe, Paytm', icon: <Smartphone size={22} color="#7c3aed" /> },
                                ].map(method => (
                                    <div
                                        key={method.id}
                                        onClick={() => setPaymentMethod(method.id)}
                                        style={{
                                            padding: '16px 20px', borderRadius: 12, cursor: 'pointer',
                                            border: `2px solid ${paymentMethod === method.id ? '#4f46e5' : 'var(--border-color)'}`,
                                            background: paymentMethod === method.id ? '#ede9fe' : 'var(--bg-primary)',
                                            display: 'flex', alignItems: 'center', gap: 16,
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        <div style={{
                                            width: 44, height: 44, borderRadius: 10,
                                            background: 'var(--card-bg)', display: 'flex',
                                            alignItems: 'center', justifyContent: 'center',
                                            boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                                        }}>
                                            {method.icon}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <p style={{ margin: 0, fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>{method.label}</p>
                                            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{method.desc}</p>
                                        </div>
                                        <div style={{
                                            width: 20, height: 20, borderRadius: '50%',
                                            border: `2px solid ${paymentMethod === method.id ? '#4f46e5' : 'var(--border-color)'}`,
                                            background: paymentMethod === method.id ? '#4f46e5' : 'transparent',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                                        }}>
                                            {paymentMethod === method.id && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'white' }} />}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Card Details */}
                            {paymentMethod === 'card' && (
                                <div style={{
                                    padding: 20, borderRadius: 12,
                                    background: 'var(--bg-primary)', border: '1px solid var(--border-color)',
                                    marginBottom: 20
                                }}>
                                    <h4 style={{ margin: '0 0 16px', fontSize: '0.95rem', fontWeight: 700 }}>Card Details</h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                        <input type="text" placeholder="Card Number (1234 5678 9012 3456)"
                                            value={cardData.number} onChange={e => setCardData({ ...cardData, number: e.target.value })}
                                            className="form-control" maxLength={19} />
                                        <input type="text" placeholder="Cardholder Name"
                                            value={cardData.name} onChange={e => setCardData({ ...cardData, name: e.target.value })}
                                            className="form-control" />
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                                            <input type="text" placeholder="MM/YY"
                                                value={cardData.expiry} onChange={e => setCardData({ ...cardData, expiry: e.target.value })}
                                                className="form-control" maxLength={5} />
                                            <input type="password" placeholder="CVV"
                                                value={cardData.cvv} onChange={e => setCardData({ ...cardData, cvv: e.target.value })}
                                                className="form-control" maxLength={4} />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* UPI Details */}
                            {paymentMethod === 'upi' && (
                                <div style={{
                                    padding: 20, borderRadius: 12,
                                    background: 'var(--bg-primary)', border: '1px solid var(--border-color)',
                                    marginBottom: 20
                                }}>
                                    <h4 style={{ margin: '0 0 16px', fontSize: '0.95rem', fontWeight: 700 }}>UPI ID</h4>
                                    <input type="text" placeholder="yourname@upi"
                                        value={upiId} onChange={e => setUpiId(e.target.value)}
                                        className="form-control" />
                                </div>
                            )}

                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                                <button
                                    onClick={() => setCheckoutStep(0)}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 8,
                                        padding: '12px 24px', borderRadius: 10,
                                        background: 'var(--bg-primary)', border: '1px solid var(--border-color)',
                                        color: 'var(--text-primary)', cursor: 'pointer', fontWeight: 600
                                    }}
                                >
                                    <ArrowLeft size={16} /> Back
                                </button>
                                <button
                                    onClick={handleNextStep}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 8,
                                        padding: '12px 28px', borderRadius: 10,
                                        background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                        color: 'white', border: 'none', cursor: 'pointer',
                                        fontWeight: 700, fontSize: '0.95rem',
                                        boxShadow: '0 4px 12px rgba(79,70,229,0.3)'
                                    }}
                                >
                                    Review Order <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Review */}
                    {checkoutStep === 2 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                            {/* Items Review */}
                            <div style={{ background: 'var(--card-bg)', borderRadius: 16, border: '1px solid var(--border-color)', padding: 28 }}>
                                <h3 style={{ margin: '0 0 20px', fontSize: '1.1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <ShoppingCart size={20} color="#4f46e5" /> Order Items ({getCartItemCount()})
                                </h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    {cart.map(item => (
                                        <div key={item._id} style={{
                                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                            padding: '12px 16px', borderRadius: 10, background: 'var(--bg-primary)'
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                                <div style={{
                                                    width: 40, height: 40, borderRadius: 8,
                                                    background: 'linear-gradient(135deg, #ede9fe, #ddd6fe)',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                                }}>
                                                    <Package size={20} color="#7c3aed" />
                                                </div>
                                                <div>
                                                    <p style={{ margin: 0, fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{item.name}</p>
                                                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Qty: {item.quantity} × ₹{item.price?.toFixed(2)}</p>
                                                </div>
                                            </div>
                                            <span style={{ fontWeight: 800, color: '#4f46e5' }}>₹{(item.price * item.quantity).toFixed(2)}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Address & Payment Review */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                                <div style={{ background: 'var(--card-bg)', borderRadius: 16, border: '1px solid var(--border-color)', padding: 24 }}>
                                    <h3 style={{ margin: '0 0 16px', fontSize: '1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
                                        <MapPin size={18} color="#4f46e5" /> Delivery Address
                                    </h3>
                                    <div style={{ fontSize: '0.9rem', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                                        <p style={{ margin: 0, fontWeight: 700, color: 'var(--text-primary)' }}>{deliveryAddress?.name}</p>
                                        <p style={{ margin: 0 }}>{deliveryAddress?.street}</p>
                                        <p style={{ margin: 0 }}>{deliveryAddress?.city}, {deliveryAddress?.state} - {deliveryAddress?.zipCode}</p>
                                        <p style={{ margin: 0 }}>📞 {deliveryAddress?.phone}</p>
                                    </div>
                                    <button onClick={() => setCheckoutStep(0)}
                                        style={{ marginTop: 12, background: 'none', border: 'none', color: '#4f46e5', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' }}>
                                        Change Address
                                    </button>
                                </div>

                                <div style={{ background: 'var(--card-bg)', borderRadius: 16, border: '1px solid var(--border-color)', padding: 24 }}>
                                    <h3 style={{ margin: '0 0 16px', fontSize: '1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
                                        <CreditCard size={18} color="#4f46e5" /> Payment
                                    </h3>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                        {paymentMethod === 'cod' && <Banknote size={24} color="#16a34a" />}
                                        {paymentMethod === 'card' && <CreditCard size={24} color="#2563eb" />}
                                        {paymentMethod === 'upi' && <Smartphone size={24} color="#7c3aed" />}
                                        <div>
                                            <p style={{ margin: 0, fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                                                {paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'card' ? 'Credit/Debit Card' : 'UPI Payment'}
                                            </p>
                                            {paymentMethod === 'upi' && upiId && <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{upiId}</p>}
                                        </div>
                                    </div>
                                    <button onClick={() => setCheckoutStep(1)}
                                        style={{ marginTop: 12, background: 'none', border: 'none', color: '#4f46e5', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem' }}>
                                        Change Payment
                                    </button>
                                </div>
                            </div>

                            {/* Price Summary */}
                            <div style={{ background: 'var(--card-bg)', borderRadius: 16, border: '1px solid var(--border-color)', padding: 24 }}>
                                <h3 style={{ margin: '0 0 16px', fontSize: '1rem', fontWeight: 800 }}>Price Summary</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                        <span>Subtotal</span><span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>₹{subtotal.toFixed(2)}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                        <span>Shipping</span>
                                        <span style={{ color: shipping === 0 ? '#22c55e' : 'var(--text-primary)', fontWeight: 600 }}>
                                            {shipping === 0 ? 'FREE' : `₹${shipping}`}
                                        </span>
                                    </div>
                                    {appliedCoupon && (
                                        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#22c55e', fontSize: '0.9rem' }}>
                                            <span>Discount ({appliedCoupon.code})</span>
                                            <span style={{ fontWeight: 600 }}>-₹{discount.toFixed(2)}</span>
                                        </div>
                                    )}
                                    <div style={{ borderTop: '2px solid var(--border-color)', paddingTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)' }}>Total</span>
                                        <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#4f46e5' }}>₹{total.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <button
                                    onClick={() => setCheckoutStep(1)}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 8,
                                        padding: '12px 24px', borderRadius: 10,
                                        background: 'var(--bg-primary)', border: '1px solid var(--border-color)',
                                        color: 'var(--text-primary)', cursor: 'pointer', fontWeight: 600
                                    }}
                                >
                                    <ArrowLeft size={16} /> Back
                                </button>
                                <button
                                    onClick={handlePlaceOrder}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 8,
                                        padding: '14px 36px', borderRadius: 12,
                                        background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                                        color: 'white', border: 'none', cursor: 'pointer',
                                        fontWeight: 800, fontSize: '1rem',
                                        boxShadow: '0 4px 16px rgba(34,197,94,0.4)',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    <CheckCircle size={20} /> Place Order — ₹{total.toFixed(2)}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* ══════════════════════════════════════════════════════════════════ */}
            {/* ORDER SUCCESS - FLIPKART STYLE */}
            {/* ══════════════════════════════════════════════════════════════════ */}
            {activeTab === 'success' && orderSuccess && (
                <div style={{ maxWidth: 800, margin: '0 auto' }}>
                    {/* Main Success Card */}
                    <div style={{
                        background: 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)',
                        borderRadius: 24,
                        border: '1px solid #22c55e',
                        padding: '40px 32px',
                        marginBottom: 24,
                        boxShadow: '0 8px 32px rgba(34,197,94,0.15)',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        {/* Decorative Elements */}
                        <div style={{
                            position: 'absolute',
                            top: -50,
                            right: -50,
                            width: 150,
                            height: 150,
                            borderRadius: '50%',
                            background: 'rgba(34,197,94,0.1)'
                        }} />
                        <div style={{
                            position: 'absolute',
                            bottom: -30,
                            left: -30,
                            width: 100,
                            height: 100,
                            borderRadius: '50%',
                            background: 'rgba(34,197,94,0.08)'
                        }} />
                        
                        {/* Success Animation Container */}
                        <div style={{ textAlign: 'center', marginBottom: 32 }}>
                            <div style={{
                                width: 100,
                                height: 100,
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 20px',
                                boxShadow: '0 12px 40px rgba(34,197,94,0.4)',
                                animation: 'pulse 2s ease-in-out infinite'
                            }}>
                                <CheckCircle size={50} color="white" />
                            </div>
                            
                            <h2 style={{ 
                                margin: '0 0 8px', 
                                fontSize: '2rem', 
                                fontWeight: 800, 
                                color: '#166534',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 12
                            }}>
                                <PartyPopper size={32} color="#f59e0b" />
                                Order Placed Successfully!
                                <PartyPopper size={32} color="#f59e0b" style={{ transform: 'scaleX(-1)' }} />
                            </h2>
                            <p style={{ margin: '0 0 8px', color: '#15803d', fontSize: '1.1rem', fontWeight: 500 }}>
                                Thank you for your order! 🎉
                            </p>
                            <p style={{ margin: 0, color: '#166534', fontSize: '0.95rem' }}>
                                Your order has been confirmed and will be delivered soon.
                            </p>
                        </div>

                        {/* Order Details Grid */}
                        <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                            gap: 16,
                            marginBottom: 24
                        }}>
                            {/* Order ID */}
                            <div style={{
                                padding: '16px 20px',
                                borderRadius: 16,
                                background: 'var(--card-bg)',
                                border: '1px solid var(--border-color)',
                                textAlign: 'center'
                            }}>
                                <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: '#6b7280', fontWeight: 600 }}>
                                    Order ID
                                </p>
                                <p style={{ margin: 0, fontSize: '1.3rem', fontWeight: 800, color: '#4f46e5' }}>
                                    #{orderSuccess.orderId}
                                </p>
                            </div>

                            {/* Estimated Delivery */}
                            <div style={{
                                padding: '16px 20px',
                                borderRadius: 16,
                                background: 'var(--card-bg)',
                                border: '1px solid var(--border-color)',
                                textAlign: 'center'
                            }}>
                                <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: '#6b7280', fontWeight: 600 }}>
                                    Estimated Delivery
                                </p>
                                <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#059669' }}>
                                    {new Date(orderSuccess.estimatedDelivery).toLocaleDateString('en-IN', {
                                        weekday: 'short',
                                        day: 'numeric',
                                        month: 'short',
                                        year: 'numeric'
                                    })}
                                </p>
                            </div>

                            {/* Order Total */}
                            <div style={{
                                padding: '16px 20px',
                                borderRadius: 16,
                                background: 'var(--card-bg)',
                                border: '1px solid var(--border-color)',
                                textAlign: 'center'
                            }}>
                                <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: '#6b7280', fontWeight: 600 }}>
                                    Order Total
                                </p>
                                <p style={{ margin: 0, fontSize: '1.3rem', fontWeight: 800, color: '#dc2626' }}>
                                    ₹{orderSuccess.total?.toFixed(2) || '0.00'}
                                </p>
                            </div>

                            {/* Items Count */}
                            <div style={{
                                padding: '16px 20px',
                                borderRadius: 16,
                                background: 'var(--card-bg)',
                                border: '1px solid var(--border-color)',
                                textAlign: 'center'
                            }}>
                                <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: '#6b7280', fontWeight: 600 }}>
                                    Items Ordered
                                </p>
                                <p style={{ margin: 0, fontSize: '1.3rem', fontWeight: 800, color: '#7c3aed' }}>
                                    {orderSuccess.items?.length || 0}
                                </p>
                            </div>
                        </div>

                        {/* Delivery Address */}
                        {orderSuccess.deliveryAddress && (
                            <div style={{
                                padding: '20px 24px',
                                borderRadius: 16,
                                background: 'var(--card-bg)',
                                border: '1px solid var(--border-color)',
                                marginBottom: 24
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                                    <MapPin size={18} color="#4f46e5" />
                                    <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1rem' }}>
                                        Delivery Address
                                    </span>
                                </div>
                                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                                    <strong>{orderSuccess.deliveryAddress.name}</strong>
                                    {orderSuccess.deliveryAddress.phone && (
                                        <span style={{ color: 'var(--text-secondary)' }}> • {orderSuccess.deliveryAddress.phone}</span>
                                    )}
                                    <br />
                                    {orderSuccess.deliveryAddress.street && (
                                        <>{orderSuccess.deliveryAddress.street}<br /></>
                                    )}
                                    {orderSuccess.deliveryAddress.city && orderSuccess.deliveryAddress.state && (
                                        <>
                                            {orderSuccess.deliveryAddress.city}, {orderSuccess.deliveryAddress.state} {orderSuccess.deliveryAddress.zipCode}
                                        </>
                                    )}
                                </p>
                            </div>
                        )}

                        {/* Order Items Preview */}
                        {orderSuccess.items && orderSuccess.items.length > 0 && (
                            <div style={{
                                padding: '20px 24px',
                                borderRadius: 16,
                                background: 'var(--card-bg)',
                                border: '1px solid var(--border-color)',
                                marginBottom: 24
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                                    <Package size={18} color="#7c3aed" />
                                    <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1rem' }}>
                                        Order Summary
                                    </span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                    {orderSuccess.items.slice(0, 3).map((item, index) => (
                                        <div key={index} style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 12,
                                            padding: '12px 16px',
                                            borderRadius: 12,
                                            background: '#f9fafb',
                                            border: '1px solid #f3f4f6'
                                        }}>
                                            <div style={{
                                                width: 50,
                                                height: 50,
                                                borderRadius: 10,
                                                background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: 'white',
                                                fontWeight: 700,
                                                fontSize: '1.2rem'
                                            }}>
                                                {item.name?.charAt(0) || 'P'}
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <p style={{ margin: 0, fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                                                    {item.name || 'Product'}
                                                </p>
                                                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                                    Qty: {item.quantity} × ₹{(item.price || 0).toFixed(2)}
                                                </p>
                                            </div>
                                            <p style={{ margin: 0, fontWeight: 700, color: '#dc2626', fontSize: '1rem' }}>
                                                ₹{((item.price || 0) * item.quantity).toFixed(2)}
                                            </p>
                                        </div>
                                    ))}
                                    {orderSuccess.items.length > 3 && (
                                        <p style={{ margin: 0, textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem', fontStyle: 'italic' }}>
                                            + {orderSuccess.items.length - 3} more item(s)
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Exciting Messages */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 8,
                            padding: '16px 24px',
                            borderRadius: 16,
                            background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
                            border: '1px solid #f59e0b',
                            marginBottom: 24
                        }}>
                            <Gift size={20} color="#d97706" />
                            <span style={{ color: '#92400e', fontWeight: 600, fontSize: '0.95rem' }}>
                                Hurry! Your order is being processed and will be shipped soon!
                            </span>
                            <Heart size={20} color="#dc2626" style={{ animation: 'heartbeat 1.5s ease-in-out infinite' }} />
                        </div>

                        {/* Action Buttons */}
                        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <button
                                onClick={() => { setActiveTab('orders'); setOrderSuccess(null); }}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 10,
                                    padding: '14px 32px',
                                    borderRadius: 12,
                                    background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                    color: 'white',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontWeight: 700,
                                    fontSize: '1rem',
                                    boxShadow: '0 4px 16px rgba(79,70,229,0.4)',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <Truck size={18} /> Track Order
                            </button>
                            <button
                                onClick={() => navigate('/customer')}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 10,
                                    padding: '14px 32px',
                                    borderRadius: 12,
                                    background: 'var(--card-bg)',
                                    border: '2px solid var(--border-color)',
                                    color: 'var(--text-primary)',
                                    cursor: 'pointer',
                                    fontWeight: 700,
                                    fontSize: '1rem',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <ShoppingBag size={18} /> Continue Shopping
                            </button>
                        </div>
                    </div>

                    {/* Additional Info Card */}
                    <div style={{
                        background: 'var(--card-bg)',
                        borderRadius: 16,
                        border: '1px solid var(--border-color)',
                        padding: '24px 32px',
                        textAlign: 'center'
                    }}>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            <strong>Need help?</strong> Contact our support team for any queries regarding your order.
                        </p>
                    </div>
                </div>
            )}

            {/* ══════════════════════════════════════════════════════════════════ */}
            {/* ORDERS TAB */}
            {/* ══════════════════════════════════════════════════════════════════ */}
            {activeTab === 'orders' && (
                <div>
                    {/* Filters */}
                    <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
                        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
                            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                            <input
                                type="text"
                                placeholder="Search by Order ID..."
                                value={orderSearch}
                                onChange={e => setOrderSearch(e.target.value)}
                                className="form-control"
                                style={{ paddingLeft: 36, fontSize: '0.9rem' }}
                            />
                        </div>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                            {['all', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'].map(f => (
                                <button
                                    key={f}
                                    onClick={() => setOrderFilter(f)}
                                    style={{
                                        padding: '8px 14px', borderRadius: 8,
                                        background: orderFilter === f ? '#4f46e5' : 'var(--card-bg)',
                                        color: orderFilter === f ? 'white' : 'var(--text-secondary)',
                                        fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer',
                                        border: `1px solid ${orderFilter === f ? '#4f46e5' : 'var(--border-color)'}`,
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    {f === 'all' ? 'All Orders' : f}
                                </button>
                            ))}
                        </div>
                    </div>

                    {filteredOrders.length === 0 ? (
                        <div style={{
                            padding: '80px 40px', textAlign: 'center',
                            background: 'var(--card-bg)', borderRadius: 16,
                            border: '2px dashed var(--border-color)'
                        }}>
                            <Package size={72} style={{ opacity: 0.2, marginBottom: 16, color: 'var(--text-secondary)' }} />
                            <h3 style={{ margin: '0 0 8px', color: 'var(--text-primary)' }}>No orders found</h3>
                            <p style={{ margin: '0 0 24px', color: 'var(--text-secondary)' }}>
                                {orders.length === 0 ? 'Place your first order to see it here' : 'No orders match your filter'}
                            </p>
                            {orders.length === 0 && (
                                <button
                                    onClick={() => { setActiveTab('cart'); }}
                                    style={{
                                        display: 'inline-flex', alignItems: 'center', gap: 8,
                                        padding: '12px 28px', borderRadius: 10,
                                        background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                        color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600
                                    }}
                                >
                                    <ShoppingCart size={16} /> Go to Cart
                                </button>
                            )}
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            {filteredOrders.map(order => (
                                <div key={order.orderId} style={{
                                    background: 'var(--card-bg)', borderRadius: 16,
                                    border: '1px solid var(--border-color)', overflow: 'hidden'
                                }}>
                                    {/* Order Header */}
                                    <div
                                        onClick={() => setExpandedOrder(expandedOrder === order.orderId ? null : order.orderId)}
                                        style={{
                                            padding: '20px 24px', cursor: 'pointer',
                                            background: 'var(--bg-primary)',
                                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                            borderBottom: expandedOrder === order.orderId ? '1px solid var(--border-color)' : 'none'
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                            <div style={{
                                                width: 44, height: 44, borderRadius: 10,
                                                background: 'linear-gradient(135deg, #ede9fe, #ddd6fe)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                                            }}>
                                                <Package size={22} color="#7c3aed" />
                                            </div>
                                            <div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                                                    <span style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>
                                                        #{order.orderId}
                                                    </span>
                                                    <StatusBadge status={order.status} />
                                                </div>
                                                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                                                    {formatDate(order.orderDate)} at {formatTime(order.orderDate)} · {order.items?.length} item{order.items?.length !== 1 ? 's' : ''}
                                                </p>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                            <span style={{ fontWeight: 800, fontSize: '1.2rem', color: '#4f46e5' }}>
                                                ₹{order.total?.toFixed(2)}
                                            </span>
                                            {expandedOrder === order.orderId ? <ChevronUp size={20} color="var(--text-secondary)" /> : <ChevronDown size={20} color="var(--text-secondary)" />}
                                        </div>
                                    </div>

                                    {/* Expanded Order Details */}
                                    {expandedOrder === order.orderId && (
                                        <div style={{ padding: '24px' }}>
                                            {/* Tracking Timeline */}
                                            <div style={{ marginBottom: 28 }}>
                                                <h4 style={{ margin: '0 0 20px', fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                                    Order Tracking
                                                </h4>
                                                <div style={{ position: 'relative' }}>
                                                    <div style={{
                                                        position: 'absolute', left: 19, top: 0, bottom: 0, width: 2,
                                                        background: 'var(--border-color)', zIndex: 0
                                                    }} />
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                                                        {order.timeline?.map((step, idx) => (
                                                            <div key={step.status} style={{
                                                                display: 'flex', alignItems: 'flex-start', gap: 16,
                                                                paddingBottom: idx < order.timeline.length - 1 ? 20 : 0,
                                                                position: 'relative', zIndex: 1
                                                            }}>
                                                                <div style={{
                                                                    width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                                                                    background: step.completed
                                                                        ? 'linear-gradient(135deg, #22c55e, #16a34a)'
                                                                        : 'var(--card-bg)',
                                                                    border: `2px solid ${step.completed ? '#22c55e' : 'var(--border-color)'}`,
                                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                                    boxShadow: step.completed ? '0 2px 8px rgba(34,197,94,0.3)' : 'none'
                                                                }}>
                                                                    {step.completed
                                                                        ? <CheckCircle size={18} color="white" />
                                                                        : <Clock size={16} color="var(--text-secondary)" />
                                                                    }
                                                                </div>
                                                                <div style={{ paddingTop: 8 }}>
                                                                    <p style={{
                                                                        margin: '0 0 2px', fontWeight: step.completed ? 700 : 500,
                                                                        color: step.completed ? 'var(--text-primary)' : 'var(--text-secondary)',
                                                                        fontSize: '0.95rem'
                                                                    }}>{step.status}</p>
                                                                    {step.date && (
                                                                        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                                                            {formatDate(step.date)} at {formatTime(step.date)}
                                                                        </p>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
                                                {/* Delivery Address */}
                                                <div style={{ padding: 16, borderRadius: 12, background: 'var(--bg-primary)', border: '1px solid var(--border-color)' }}>
                                                    <h4 style={{ margin: '0 0 12px', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: 6 }}>
                                                        <MapPin size={14} /> Delivery Address
                                                    </h4>
                                                    <div style={{ fontSize: '0.88rem', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                                                        <p style={{ margin: 0, fontWeight: 700, color: 'var(--text-primary)' }}>{order.deliveryAddress?.name}</p>
                                                        <p style={{ margin: 0 }}>{order.deliveryAddress?.street}</p>
                                                        <p style={{ margin: 0 }}>{order.deliveryAddress?.city}, {order.deliveryAddress?.state} {order.deliveryAddress?.zipCode}</p>
                                                        <p style={{ margin: 0 }}>📞 {order.deliveryAddress?.phone}</p>
                                                    </div>
                                                </div>

                                                {/* Order Items */}
                                                <div style={{ padding: 16, borderRadius: 12, background: 'var(--bg-primary)', border: '1px solid var(--border-color)' }}>
                                                    <h4 style={{ margin: '0 0 12px', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: 6 }}>
                                                        <Package size={14} /> Items
                                                    </h4>
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                                        {order.items?.map((item, idx) => (
                                                            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                                                                <span style={{ color: 'var(--text-secondary)' }}>
                                                                    <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{item.quantity}×</span> {item.name}
                                                                </span>
                                                                <span style={{ fontWeight: 700, color: '#4f46e5' }}>₹{(item.price * item.quantity).toFixed(2)}</span>
                                                            </div>
                                                        ))}
                                                        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 8, marginTop: 4, display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
                                                            <span style={{ color: 'var(--text-primary)' }}>Total</span>
                                                            <span style={{ color: '#4f46e5' }}>₹{order.total?.toFixed(2)}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                                                {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
                                                    <button
                                                        onClick={() => updateOrderStatus(order.orderId, 'Cancelled')}
                                                        style={{
                                                            display: 'flex', alignItems: 'center', gap: 6,
                                                            padding: '8px 16px', borderRadius: 8,
                                                            background: '#fef2f2', border: '1px solid #fecaca',
                                                            color: '#dc2626', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem'
                                                        }}
                                                    >
                                                        <X size={14} /> Cancel Order
                                                    </button>
                                                )}
                                                {order.status === 'Processing' && (
                                                    <button
                                                        onClick={() => updateOrderStatus(order.orderId, 'Shipped')}
                                                        style={{
                                                            display: 'flex', alignItems: 'center', gap: 6,
                                                            padding: '8px 16px', borderRadius: 8,
                                                            background: '#dbeafe', border: '1px solid #bfdbfe',
                                                            color: '#2563eb', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem'
                                                        }}
                                                    >
                                                        <Truck size={14} /> Mark as Shipped
                                                    </button>
                                                )}
                                                {order.status === 'Shipped' && (
                                                    <button
                                                        onClick={() => updateOrderStatus(order.orderId, 'Out for Delivery')}
                                                        style={{
                                                            display: 'flex', alignItems: 'center', gap: 6,
                                                            padding: '8px 16px', borderRadius: 8,
                                                            background: '#fef3c7', border: '1px solid #fde68a',
                                                            color: '#d97706', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem'
                                                        }}
                                                    >
                                                        <Truck size={14} /> Out for Delivery
                                                    </button>
                                                )}
                                                {order.status === 'Out for Delivery' && (
                                                    <button
                                                        onClick={() => updateOrderStatus(order.orderId, 'Delivered')}
                                                        style={{
                                                            display: 'flex', alignItems: 'center', gap: 6,
                                                            padding: '8px 16px', borderRadius: 8,
                                                            background: '#dcfce7', border: '1px solid #bbf7d0',
                                                            color: '#16a34a', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem'
                                                        }}
                                                    >
                                                        <CheckCircle size={14} /> Mark Delivered
                                                    </button>
                                                )}
                                                {/* Return Button - only for delivered orders */}
                                                {order.status === 'Delivered' && (!order.returnStatus || order.returnStatus === 'None') && (
                                                    <button
                                                        onClick={() => handleReturnRequest(order)}
                                                        style={{
                                                            display: 'flex', alignItems: 'center', gap: 6,
                                                            padding: '8px 16px', borderRadius: 8,
                                                            background: '#fef3c7', border: '1px solid #fde68a',
                                                            color: '#d97706', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem'
                                                        }}
                                                    >
                                                        <RotateCcw size={14} /> Request Return
                                                    </button>
                                                )}
                                                {/* Show return status */}
                                                {order.returnStatus && order.returnStatus !== 'None' && (
                                                    <span style={{
                                                        display: 'flex', alignItems: 'center', gap: 6,
                                                        padding: '8px 16px', borderRadius: 8,
                                                        background: order.returnStatus === 'Return Approved' || order.returnStatus === 'Return Completed' ? '#dcfce7' : order.returnStatus === 'Return Rejected' ? '#fee2e2' : '#fef3c7',
                                                        border: '1px solid',
                                                        borderColor: order.returnStatus === 'Return Approved' || order.returnStatus === 'Return Completed' ? '#bbf7d0' : order.returnStatus === 'Return Rejected' ? '#fecaca' : '#fde68a',
                                                        color: order.returnStatus === 'Return Approved' || order.returnStatus === 'Return Completed' ? '#16a34a' : order.returnStatus === 'Return Rejected' ? '#dc2626' : '#d97706',
                                                        fontWeight: 600, fontSize: '0.85rem'
                                                    }}>
                                                        <RotateCcw size={14} /> {order.returnStatus}
                                                    </span>
                                                )}
                                                <button
                                                    onClick={() => removeOrder(order.orderId)}
                                                    style={{
                                                        display: 'flex', alignItems: 'center', gap: 6,
                                                        padding: '8px 16px', borderRadius: 8,
                                                        background: 'var(--bg-primary)', border: '1px solid var(--border-color)',
                                                        color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem'
                                                    }}
                                                >
                                                    <Trash2 size={14} /> Remove
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default OrderPage;

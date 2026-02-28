import React, { useState } from 'react';
import { Trash2, Plus, Minus, MapPin, Truck, CheckCircle, Clock, Package, ShoppingCart, ArrowLeft, Home, PartyPopper, Gift, Eye, ShoppingBag, Heart, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';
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

const CartPage = () => {
    const {
        cart,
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

    const navigate = useNavigate();
    const [showAddressForm, setShowAddressForm] = useState(!deliveryAddress);
    const [activeTab, setActiveTab] = useState('cart'); // 'cart' or 'orders' or 'success'
    const [orderSuccess, setOrderSuccess] = useState(null);
    const [addressData, setAddressData] = useState({
        name: deliveryAddress?.name || '',
        street: deliveryAddress?.street || '',
        city: deliveryAddress?.city || '',
        state: deliveryAddress?.state || '',
        zipCode: deliveryAddress?.zipCode || '',
        phone: deliveryAddress?.phone || ''
    });
    const [availableCities, setAvailableCities] = useState(getCitiesForState(deliveryAddress?.state || ''));
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('Cash on Delivery');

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

        const order = await placeOrder(selectedPaymentMethod);
        if (order) {
            setOrderSuccess(order);
            setActiveTab('success');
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

    return (
        <div className="main-content">
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <button
                        onClick={() => navigate(-1)}
                        className="btn-icon"
                        style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
                    >
                        <ArrowLeft size={24} color="var(--text-primary)" />
                    </button>
                    <div>
                        <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 12 }}>
                            <ShoppingCart size={28} color="var(--primary-color)" />
                            Shopping & Orders
                        </h1>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 24, borderBottom: '1px solid var(--border-color)', paddingBottom: 0 }}>
                <button
                    onClick={() => setActiveTab('cart')}
                    style={{
                        padding: '12px 24px',
                        background: 'transparent',
                        border: 'none',
                        borderBottom: activeTab === 'cart' ? '2px solid var(--primary-color)' : '2px solid transparent',
                        color: activeTab === 'cart' ? 'var(--primary-color)' : 'var(--text-secondary)',
                        fontWeight: 600,
                        fontSize: '1rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        marginBottom: -1
                    }}
                >
                    Shopping Cart ({getCartItemCount()})
                </button>
                <button
                    onClick={() => setActiveTab('orders')}
                    style={{
                        padding: '12px 24px',
                        background: 'transparent',
                        border: 'none',
                        borderBottom: activeTab === 'orders' ? '2px solid var(--primary-color)' : '2px solid transparent',
                        color: activeTab === 'orders' ? 'var(--primary-color)' : 'var(--text-secondary)',
                        fontWeight: 600,
                        fontSize: '1rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        marginBottom: -1
                    }}
                >
                    My Orders
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: activeTab === 'cart' ? '2fr 1fr' : '1fr', gap: 24 }}>
                {/* Main Content Area */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    {activeTab === 'success' && orderSuccess ? (
                        <div style={{ maxWidth: 800, margin: '0 auto', width: '100%' }}>
                            {/* Main Success Card */}
                            <div style={{
                                background: 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)',
                                borderRadius: 24,
                                border: '1px solid #22c55e',
                                padding: '40px 32px',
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
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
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
                                        <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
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
                                        <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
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
                                        <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                                            Order Total
                                        </p>
                                        <p style={{ margin: 0, fontSize: '1.3rem', fontWeight: 800, color: '#dc2626' }}>
                                            ₹{orderSuccess.total?.toFixed(2) || '0.00'}
                                        </p>
                                    </div>
                                </div>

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
                        </div>
                    ) : activeTab === 'cart' ? (
                        <>
                            {cart.length === 0 ? (
                                <div style={{
                                    padding: 60,
                                    textAlign: 'center',
                                    background: 'var(--card-bg)',
                                    borderRadius: 12,
                                    border: '1px solid var(--border-color)',
                                    color: 'var(--text-secondary)'
                                }}>
                                    <Package size={64} style={{ opacity: 0.5, marginBottom: 16 }} />
                                    <p style={{ fontSize: '1.1rem', marginBottom: 20 }}>Your cart is empty</p>
                                    <button
                                        onClick={() => navigate('/customer')}
                                        className="btn btn-primary"
                                        style={{ display: 'inline-flex', width: 'auto', alignItems: 'center', gap: 8 }}
                                    >
                                        <Package size={18} />
                                        Browse Products
                                    </button>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                    {cart.map((item) => (
                                        <div
                                            key={item._id}
                                            style={{
                                                background: 'var(--card-bg)',
                                                padding: 20,
                                                borderRadius: 12,
                                                border: '1px solid var(--border-color)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 20,
                                                flexWrap: 'wrap'
                                            }}
                                        >
                                            {/* Product Image */}
                                            {item.image ? (
                                                <img 
                                                    src={item.image} 
                                                    alt={item.name}
                                                    style={{
                                                        width: 80,
                                                        height: 80,
                                                        objectFit: 'cover',
                                                        borderRadius: 8
                                                    }}
                                                />
                                            ) : (
                                                <div style={{
                                                    width: 80,
                                                    height: 80,
                                                    background: 'var(--border-color)',
                                                    borderRadius: 8,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'var(--text-secondary)'
                                                }}>
                                                    <Package size={32} />
                                                </div>
                                            )}

                                            {/* Product Info */}
                                            <div style={{ flex: 1, minWidth: 200 }}>
                                                <h3 style={{ margin: '0 0 4px', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{item.name}</h3>
                                                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Rs {item.price?.toFixed(2)}</p>
                                            </div>

                                            {/* Quantity Controls */}
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                                <button
                                                    onClick={() => updateCartQuantity(item._id, item.quantity - 1)}
                                                    style={{
                                                        width: 32,
                                                        height: 32,
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        border: '1px solid var(--border-color)',
                                                        borderRadius: 8,
                                                        background: 'var(--bg-primary)',
                                                        cursor: 'pointer',
                                                        color: 'var(--text-primary)'
                                                    }}
                                                >
                                                    <Minus size={16} />
                                                </button>
                                                <span style={{ width: 30, textAlign: 'center', fontWeight: 600 }}>{item.quantity}</span>
                                                <button
                                                    onClick={() => updateCartQuantity(item._id, item.quantity + 1)}
                                                    style={{
                                                        width: 32,
                                                        height: 32,
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        border: '1px solid var(--border-color)',
                                                        borderRadius: 8,
                                                        background: 'var(--bg-primary)',
                                                        cursor: 'pointer',
                                                        color: 'var(--text-primary)'
                                                    }}
                                                >
                                                    <Plus size={16} />
                                                </button>
                                            </div>

                                            {/* Total & Remove */}
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginLeft: 'auto' }}>
                                                <span style={{ fontWeight: 700, fontSize: '1.1rem', minWidth: 100, textAlign: 'right', color: 'var(--primary-color)' }}>
                                                    Rs {(item.price * item.quantity).toFixed(2)}
                                                </span>
                                                <button
                                                    onClick={() => removeFromCart(item._id)}
                                                    style={{
                                                        padding: 8,
                                                        background: '#fef2f2',
                                                        border: '1px solid #fecaca',
                                                        borderRadius: 8,
                                                        color: '#dc2626',
                                                        cursor: 'pointer',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center'
                                                    }}
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        // Orders View
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                            {orders.length === 0 ? (
                                <div style={{
                                    padding: 60,
                                    textAlign: 'center',
                                    background: 'var(--card-bg)',
                                    borderRadius: 12,
                                    border: '1px solid var(--border-color)',
                                    color: 'var(--text-secondary)'
                                }}>
                                    <Clock size={64} style={{ opacity: 0.5, marginBottom: 16 }} />
                                    <p style={{ fontSize: '1.1rem' }}>No orders yet</p>
                                </div>
                            ) : (
                                orders.map((order) => (
                                    <div
                                        key={order.orderId}
                                        style={{
                                            background: 'var(--card-bg)',
                                            borderRadius: 12,
                                            border: '1px solid var(--border-color)',
                                            overflow: 'hidden'
                                        }}
                                    >
                                        <div style={{
                                            padding: 20,
                                            borderBottom: '1px solid var(--border-color)',
                                            background: 'var(--bg-primary)'
                                        }}>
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
                                                                background: getStatusColor(order.status)
                                                            }}
                                                        >
                                                            {order.status}
                                                        </span>
                                                    </div>
                                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0 }}>
                                                        {new Date(order.date).toLocaleDateString()} at {new Date(order.date).toLocaleTimeString()}
                                                    </p>
                                                </div>
                                                <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--primary-color)' }}>
                                                    Rs {order.total?.toFixed(2)}
                                                </span>
                                            </div>

                                            {/* Timeline */}
                                            <div style={{ position: 'relative', marginTop: 24, marginBottom: 8 }}>
                                                <div style={{
                                                    position: 'absolute',
                                                    top: 12,
                                                    left: 0,
                                                    right: 0,
                                                    height: 2,
                                                    background: 'var(--border-color)',
                                                    zIndex: 0
                                                }}></div>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}>
                                                    {order.timeline.map((item, index) => (
                                                        <div key={item.status} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                                                            <div
                                                                style={{
                                                                    width: 24,
                                                                    height: 24,
                                                                    borderRadius: '50%',
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    justifyContent: 'center',
                                                                    marginBottom: 8,
                                                                    background: item.completed ? 'var(--primary-color)' : 'var(--border-color)',
                                                                    color: 'white'
                                                                }}
                                                            >
                                                                {item.completed ? (
                                                                    <CheckCircle size={14} />
                                                                ) : (
                                                                    <Clock size={12} color="var(--text-secondary)" />
                                                                )}
                                                            </div>
                                                            <span style={{
                                                                fontSize: '0.75rem',
                                                                color: item.completed ? 'var(--primary-color)' : 'var(--text-secondary)',
                                                                fontWeight: item.completed ? 600 : 400
                                                            }}>
                                                                {item.status}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <div style={{ padding: 20 }}>
                                            <div style={{ marginBottom: 20 }}>
                                                <h4 style={{
                                                    fontSize: '0.85rem',
                                                    fontWeight: 600,
                                                    color: 'var(--text-secondary)',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '0.05em',
                                                    marginBottom: 8
                                                }}>Delivery To</h4>
                                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.95rem' }}>
                                                    <MapPin size={18} color="var(--text-secondary)" style={{ marginTop: 2 }} />
                                                    <div>
                                                        <p style={{ margin: '0 0 2px', fontWeight: 600 }}>{order.deliveryAddress?.name}</p>
                                                        <p style={{ margin: '0 0 2px' }}>{order.deliveryAddress?.street}</p>
                                                        <p style={{ margin: '0 0 2px' }}>{order.deliveryAddress?.city}, {order.deliveryAddress?.state} {order.deliveryAddress?.zipCode}</p>
                                                        <p style={{ margin: 0 }}>{order.deliveryAddress?.phone}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <h4 style={{
                                                    fontSize: '0.85rem',
                                                    fontWeight: 600,
                                                    color: 'var(--text-secondary)',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '0.05em',
                                                    marginBottom: 12
                                                }}>Items</h4>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                                    {order.items?.map((item, idx) => (
                                                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                                                            <span>
                                                                <span style={{ fontWeight: 600 }}>{item.quantity}x</span> {item.name}
                                                            </span>
                                                            <span>Rs {(item.price * item.quantity).toFixed(2)}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>

                {/* Sidebar Summary Area - Only for Cart View */}
                {activeTab === 'cart' && (
                    <div>
                        <div style={{
                            background: 'var(--card-bg)',
                            borderRadius: 12,
                            border: '1px solid var(--border-color)',
                            padding: 24,
                            position: 'sticky',
                            top: 24
                        }}>
                            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0 0 20px', color: 'var(--text-primary)' }}>Order Summary</h2>

                            {/* Delivery Address Section */}
                            <div style={{ marginBottom: 24 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                                    <h3 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8, margin: 0 }}>
                                        <MapPin size={18} /> Delivery Address
                                    </h3>
                                    {deliveryAddress && !showAddressForm && (
                                        <button
                                            onClick={() => setShowAddressForm(true)}
                                            style={{
                                                background: 'none',
                                                border: 'none',
                                                color: 'var(--primary-color)',
                                                fontWeight: 600,
                                                cursor: 'pointer',
                                                fontSize: '0.9rem'
                                            }}
                                        >
                                            Change
                                        </button>
                                    )}
                                </div>

                                {showAddressForm || !deliveryAddress ? (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                        <input
                                            type="text"
                                            placeholder="Full Name"
                                            className="form-control"
                                            value={addressData.name}
                                            onChange={(e) => setAddressData({ ...addressData, name: e.target.value })}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Street Address"
                                            className="form-control"
                                            value={addressData.street}
                                            onChange={(e) => setAddressData({ ...addressData, street: e.target.value })}
                                        />
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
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
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                                            <input
                                                type="text"
                                                placeholder="Zip Code"
                                                className="form-control"
                                                value={addressData.zipCode}
                                                onChange={(e) => setAddressData({ ...addressData, zipCode: e.target.value })}
                                            />
                                            <input
                                                type="tel"
                                                placeholder="Phone"
                                                className="form-control"
                                                value={addressData.phone}
                                                onChange={(e) => setAddressData({ ...addressData, phone: e.target.value })}
                                            />
                                        </div>
                                        <button
                                            onClick={handleSaveAddress}
                                            className="btn btn-secondary"
                                            style={{ width: '100%', justifyContent: 'center' }}
                                        >
                                            Save Address
                                        </button>
                                    </div>
                                ) : (
                                    <div style={{
                                        padding: 12,
                                        background: 'var(--bg-primary)',
                                        borderRadius: 8,
                                        fontSize: '0.9rem',
                                        lineHeight: '1.5',
                                        color: 'var(--text-secondary)'
                                    }}>
                                        <p style={{ fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 4px' }}>{deliveryAddress.name}</p>
                                        <p style={{ margin: 0 }}>{deliveryAddress.street}</p>
                                        <p style={{ margin: 0 }}>{deliveryAddress.city}, {deliveryAddress.state} {deliveryAddress.zipCode}</p>
                                        <p style={{ margin: 0 }}>{deliveryAddress.phone}</p>
                                    </div>
                                )}
                            </div>

                            <div style={{
                                borderTop: '1px solid var(--border-color)',
                                paddingTop: 16,
                                marginBottom: 20
                            }}>
                                {/* Payment Method Selection */}
                                <div style={{ marginBottom: 20 }}>
                                    <h3 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8, margin: '0 0 12px' }}>
                                        <CreditCard size={18} /> Payment Method
                                    </h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                        {[
                                            { id: 'Cash on Delivery', label: 'Cash on Delivery', desc: 'Pay when your order arrives', icon: '💵' },
                                            { id: 'Credit/Debit Card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay', icon: '💳' },
                                            { id: 'UPI', label: 'UPI Payment', desc: 'Pay using UPI apps', icon: '📱' },
                                            { id: 'Net Banking', label: 'Net Banking', desc: 'All major banks supported', icon: '🏦' }
                                        ].map((method) => (
                                            <label
                                                key={method.id}
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 12,
                                                    padding: '12px 16px',
                                                    borderRadius: 12,
                                                    border: selectedPaymentMethod === method.id 
                                                        ? '2px solid var(--primary-color)' 
                                                        : '1px solid var(--border-color)',
                                                    background: selectedPaymentMethod === method.id 
                                                        ? 'rgba(79, 70, 229, 0.05)' 
                                                        : 'var(--bg-primary)',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.2s ease'
                                                }}
                                            >
                                                <input
                                                    type="radio"
                                                    name="paymentMethod"
                                                    value={method.id}
                                                    checked={selectedPaymentMethod === method.id}
                                                    onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                                                    style={{ display: 'none' }}
                                                />
                                                <span style={{ fontSize: '1.5rem' }}>{method.icon}</span>
                                                <div style={{ flex: 1 }}>
                                                    <p style={{ margin: 0, fontWeight: 600, fontSize: '0.95rem' }}>{method.label}</p>
                                                    <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{method.desc}</p>
                                                </div>
                                                <div style={{
                                                    width: 20,
                                                    height: 20,
                                                    borderRadius: '50%',
                                                    border: selectedPaymentMethod === method.id 
                                                        ? '6px solid var(--primary-color)' 
                                                        : '2px solid var(--border-color)',
                                                    transition: 'all 0.2s ease'
                                                }}></div>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '1.25rem', fontWeight: 700, marginBottom: 4 }}>
                                    <span>Total</span>
                                    <span style={{ color: 'var(--primary-color)' }}>Rs {getCartTotal().toFixed(2)}</span>
                                </div>
                                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Including taxes and fees</p>
                            </div>

                            <button
                                onClick={handlePlaceOrder}
                                disabled={cart.length === 0}
                                className="btn btn-primary"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 8,
                                    width: '100%',
                                    marginBottom: 12,
                                    opacity: cart.length === 0 ? 0.6 : 1,
                                    cursor: cart.length === 0 ? 'not-allowed' : 'pointer'
                                }}
                            >
                                <Truck size={20} />
                                Place Order
                            </button>

                            <button
                                onClick={clearCart}
                                disabled={cart.length === 0}
                                style={{
                                    width: '100%',
                                    padding: '10px 16px',
                                    background: 'transparent',
                                    border: '1px solid #fecaca',
                                    color: '#dc2626',
                                    borderRadius: 8,
                                    cursor: cart.length === 0 ? 'not-allowed' : 'pointer',
                                    opacity: cart.length === 0 ? 0.5 : 1,
                                    transition: 'all 0.2s',
                                    fontWeight: 600,
                                    marginBottom: 12
                                }}
                            >
                                Clear Cart
                            </button>

                            <button
                                onClick={() => navigate('/customer')}
                                style={{
                                    width: '100%',
                                    padding: '10px 16px',
                                    background: 'transparent',
                                    border: '1px solid var(--primary-color)',
                                    color: 'var(--primary-color)',
                                    borderRadius: 8,
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                    fontWeight: 600,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 8
                                }}
                            >
                                <Package size={18} />
                                Browse Products
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartPage;

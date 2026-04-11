import React, { useState } from 'react';
import { Trash2, Plus, Minus, MapPin, Truck, CheckCircle, Clock, Package, ShoppingCart, ArrowLeft, Home, PartyPopper, Gift, Eye, ShoppingBag, Heart, CreditCard, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './CartPage.css';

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
    const [activeTab, setActiveTab] = useState('cart');
    const [orderSuccess, setOrderSuccess] = useState(null);
    const [addressData, setAddressData] = useState({
        name: deliveryAddress?.name || '',
        street: deliveryAddress?.street || '',
        city: deliveryAddress?.city || '',
        state: deliveryAddress?.state || '',
        zipCode: deliveryAddress?.zipCode || '',
        phone: deliveryAddress?.phone || ''
    });
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('Cash on Delivery');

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
        <div className="cart-page">
            {/* Amazon Navbar */}
            <nav className="amazon-navbar">
                <div className="navbar-top">
                    <div className="navbar-brand">
                        <div className="amazon-logo" onClick={() => navigate('/customer')}>
                            STOCKFLOW
                        </div>
                    </div>
                    <div className="navbar-location">
                        <MapPin size={18} className="location-icon" />
                        <div className="location-text">
                            <span className="line1">Deliver to</span>
                            <span className="line2">India</span>
                        </div>
                    </div>
                    <div className="amazon-search">
                        <input type="text" className="search-input" placeholder="Search in StockFlow" />
                        <button className="search-icon">
                            <Search size={20} />
                        </button>
                    </div>
                    <div className="navbar-actions">
                        <div className="amazon-nav-link" onClick={() => navigate('/register')}>
                            <span className="nav-link-line1">Hello, sign in</span>
                            <span className="nav-link-line2">Account</span>
                        </div>
                        <div className="amazon-nav-link" onClick={() => navigate('/customer')}>
                            <span className="nav-link-line2">Shop</span>
                        </div>
                        <div className="amazon-cart" onClick={() => navigate('/cart')}>
                            <span className="cart-count">{cart.length > 0 ? cart.length : ''}</span>
                            <span className="cart-icon">🛒</span>
                            <span className="cart-label">Cart</span>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Header */}
            <div className="cart-header">
                <h1 className="cart-title">
                    <ShoppingCart size={28} className="cart-icon-header" />
                    Shopping Cart
                </h1>
            </div>

            <div className="cart-layout">
                {/* Cart Items Section */}
                <div className="cart-items-section">
                    <h2 className="cart-section-title">
                        Shopping Cart ({getCartItemCount()} items)
                    </h2>

                    {activeTab === 'success' && orderSuccess ? (
                        <div className="order-success">
                            <div className="success-icon">
                                <CheckCircle size={40} />
                            </div>
                            <h2 className="success-title">Order Placed Successfully!</h2>
                            <p className="success-message">Thank you for your order. Your order has been confirmed.</p>
                            
                            <div className="order-details-grid">
                                <div className="order-detail-card">
                                    <div className="order-detail-label">Order ID</div>
                                    <div className="order-detail-value">#{orderSuccess.orderId}</div>
                                </div>
                                <div className="order-detail-card">
                                    <div className="order-detail-label">Estimated Delivery</div>
                                    <div className="order-detail-value">
                                        {new Date(orderSuccess.estimatedDelivery).toLocaleDateString('en-IN', {
                                            weekday: 'short', day: 'numeric', month: 'short'
                                        })}
                                    </div>
                                </div>
                                <div className="order-detail-card order-total">
                                    <div className="order-detail-label">Order Total</div>
                                    <div className="order-detail-value">₹{orderSuccess.total?.toFixed(2) || '0.00'}</div>
                                </div>
                            </div>

                            <div className="success-actions">
                                <button className="primary-btn" onClick={() => { setActiveTab('orders'); setOrderSuccess(null); }}>
                                    <Truck size={18} /> Track Order
                                </button>
                                <button className="secondary-btn" onClick={() => navigate('/customer')}>
                                    <ShoppingBag size={18} /> Continue Shopping
                                </button>
                            </div>
                        </div>
                    ) : activeTab === 'cart' ? (
                        <>
                            {cart.length === 0 ? (
                                <div className="empty-cart">
                                    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='%23ccc' viewBox='0 0 24 24'%3E%3Cpath d='M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z'/%3E%3C/svg%3E" alt="Empty cart" className="empty-cart-image" />
                                    <h3 className="empty-cart-title">Your cart is empty</h3>
                                    <p className="empty-cart-text">Looks like you haven't added anything to your cart yet.</p>
                                    <button className="shop-now-btn" onClick={() => navigate('/customer')}>
                                        Shop now
                                    </button>
                                </div>
                            ) : (
                                <div className="cart-items-list">
                                    {cart.map((item) => (
                                        <div key={item._id} className="cart-item">
                                            {item.image ? (
                                                <img src={item.image} alt={item.name} className="cart-item-image" />
                                            ) : (
                                                <div className="cart-item-image-placeholder">
                                                    <Package size={32} />
                                                </div>
                                            )}
                                            
                                            <div className="cart-item-details">
                                                <h3 className="cart-item-name">{item.name}</h3>
                                                <p className="cart-item-price">
                                                    <span className="currency">Rs.</span> {item.price?.toFixed(2)}
                                                </p>
                                                <span className={`stock-badge ${item.quantity > 10 ? 'in-stock' : item.quantity > 0 ? 'low-stock' : 'out-of-stock'}`}>
                                                    {item.quantity > 0 ? (item.quantity > 10 ? 'In Stock' : `Only ${item.quantity} left`) : 'Out of Stock'}
                                                </span>
                                                
                                                <div className="quantity-selector">
                                                    <span className="quantity-label">Qty:</span>
                                                    <div className="quantity-controls">
                                                        <button 
                                                            className="quantity-btn"
                                                            onClick={() => updateCartQuantity(item._id, item.quantity - 1)}
                                                            disabled={item.quantity <= 1}
                                                        >
                                                            <Minus size={14} />
                                                        </button>
                                                        <span className="quantity-value">{item.quantity}</span>
                                                        <button 
                                                            className="quantity-btn"
                                                            onClick={() => updateCartQuantity(item._id, item.quantity + 1)}
                                                        >
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>
                                                </div>
                                                
                                                <div className="item-actions">
                                                    <button className="delete-btn" onClick={() => removeFromCart(item._id)}>
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="orders-section">
                            {orders.length === 0 ? (
                                <div className="empty-cart">
                                    <Clock size={64} style={{ color: '#ccc', marginBottom: 16 }} />
                                    <h3 className="empty-cart-title">No orders yet</h3>
                                    <p className="empty-cart-text">You haven't placed any orders yet.</p>
                                    <button className="shop-now-btn" onClick={() => navigate('/customer')}>
                                        Start Shopping
                                    </button>
                                </div>
                            ) : (
                                orders.map((order) => (
                                    <div key={order.orderId} className="order-card">
                                        <div className="order-header">
                                            <div>
                                                <div className="order-id">Order #{order.orderId}</div>
                                                <div className="order-date">
                                                    Ordered on {new Date(order.orderDate).toLocaleDateString('en-IN')}
                                                </div>
                                            </div>
                                            <div className="order-total">
                                                Total: ₹{order.total?.toFixed(2)}
                                            </div>
                                        </div>
                                        <div className="order-items">
                                            {order.items?.map((item, idx) => (
                                                <div key={idx} className="order-item-preview">
                                                    {item.image ? (
                                                        <img src={item.image} alt={item.name} className="order-item-image" />
                                                    ) : (
                                                        <div className="cart-item-image-placeholder">
                                                            <Package size={24} />
                                                        </div>
                                                    )}
                                                    <div>
                                                        <div className="order-item-name">{item.name}</div>
                                                        <div className="order-item-qty">Qty: {item.quantity}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>

                {/* Cart Summary Sidebar */}
                {activeTab === 'cart' && cart.length > 0 && (
                    <div className="cart-summary">
                        <h3 className="summary-title">Order Summary</h3>
                        
                        <div className="summary-row">
                            <span>Subtotal ({getCartItemCount()} items)</span>
                            <span>₹{getCartTotal().toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div className="summary-row">
                            <span>Tax</span>
                            <span>₹0.00</span>
                        </div>
                        <div className="summary-row total">
                            <span>Order Total</span>
                            <span className="amount">₹{getCartTotal().toFixed(2)}</span>
                        </div>

                        <button 
                            className="checkout-btn" 
                            onClick={handlePlaceOrder}
                            disabled={cart.length === 0}
                        >
                            Proceed to Buy
                        </button>

                        <div className="secure-checkout">
                            <CheckCircle size={14} />
                            <span>Secure checkout</span>
                        </div>

                        {/* Delivery Address */}
                        {deliveryAddress && (
                            <div className="address-section" style={{ marginTop: 20 }}>
                                <h4 className="address-title">
                                    <MapPin size={16} /> Delivery Address
                                </h4>
                                <div className="address-content">
                                    <p className="name">{deliveryAddress.name}</p>
                                    <p>{deliveryAddress.street}</p>
                                    <p>{deliveryAddress.city}, {deliveryAddress.state}</p>
                                    <p>Phone: {deliveryAddress.phone}</p>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartPage;

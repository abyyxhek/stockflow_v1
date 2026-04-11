import React, { createContext, useState, useContext, useEffect } from 'react';
import API from '../utils/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [cartNotification, setCartNotification] = useState(null);
  const [deliveryAddress, setDeliveryAddress] = useState(null);
  const [orders, setOrders] = useState([]);
  const [quantities, setQuantities] = useState({});

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    const savedAddress = localStorage.getItem('deliveryAddress');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedAddress) setDeliveryAddress(JSON.parse(savedAddress));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Save delivery address
  useEffect(() => {
    if (deliveryAddress) {
      localStorage.setItem('deliveryAddress', JSON.stringify(deliveryAddress));
    }
  }, [deliveryAddress]);

  // Save orders
  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item._id === product._id);
      if (existingItem) {
        return prevCart.map(item =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });

    // Show notification
    setCartNotification({
      type: 'success',
      message: `Added ${quantity} x ${product.name} to cart`,
      product
    });
    
    // Clear notification after 3 seconds
    setTimeout(() => setCartNotification(null), 3000);
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item._id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item._id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const placeOrder = async (paymentMethod = 'Cash on Delivery', paymentDetails = {}) => {
    if (cart.length === 0 || !deliveryAddress) return null;

    // Create order object for local storage first
    const localOrder = {
      orderId: 'ORD' + Date.now().toString().slice(-8),
      items: [...cart],
      total: getCartTotal(),
      deliveryAddress: { ...deliveryAddress },
      status: 'Processing',
      orderDate: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      timeline: [
        { status: 'Order Placed', date: new Date().toISOString(), completed: true },
        { status: 'Processing', date: null, completed: false },
        { status: 'Shipped', date: null, completed: false },
        { status: 'Out for Delivery', date: null, completed: false },
        { status: 'Delivered', date: null, completed: false }
      ],
      customerId: user?._id || user?.id,
      customerName: deliveryAddress.name,
      paymentMethod: paymentMethod,
      paymentStatus: paymentMethod === 'razorpay' ? 'Paid' : 'Pending',
      razorpayOrderId: paymentDetails.razorpayOrderId || null,
      razorpayPaymentId: paymentDetails.razorpayPaymentId || null
    };

    try {
      // Prepare items for API
      const orderItems = cart.map(item => ({
        productId: item._id,
        productName: item.name,
        productPrice: item.price,
        quantity: item.quantity,
        subtotal: item.price * item.quantity
      }));

      // Call the API to create order
      const response = await API.post('/orders', {
        customerId: user?._id || user?.id,
        customerName: deliveryAddress.name,
        customerEmail: user?.email || '',
        items: orderItems,
        totalAmount: getCartTotal(),
        deliveryAddress: { ...deliveryAddress },
        paymentMethod: paymentMethod,
        paymentStatus: paymentMethod === 'razorpay' ? 'Paid' : 'Pending',
        razorpayOrderId: paymentDetails.razorpayOrderId || null,
        razorpayPaymentId: paymentDetails.razorpayPaymentId || null
      });

      if (response.data.success) {
        const newOrder = {
          orderId: response.data.order.orderId,
          items: [...cart],
          total: getCartTotal(),
          deliveryAddress: { ...deliveryAddress },
          status: 'Processing',
          orderDate: response.data.order.orderDate,
          estimatedDelivery: response.data.order.estimatedDelivery,
          timeline: response.data.order.timeline,
          _id: response.data.order._id,
          customerId: user?._id || user?.id,
          customerName: deliveryAddress.name
        };

        setOrders(prevOrders => [newOrder, ...prevOrders]);
        clearCart();
        
        return newOrder;
      }
    } catch (error) {
      console.error('Error placing order, saving locally:', error);
    }
    
    // Fallback: save order locally even if API fails
    setOrders(prevOrders => [localOrder, ...prevOrders]);
    clearCart();
    return localOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prevOrders =>
      prevOrders.map(order => {
        if (order.orderId === orderId) {
          const timeline = order.timeline.map(item => {
            if (item.status === status) {
              return { ...item, completed: true, date: new Date().toISOString() };
            }
            return item;
          });
          return { ...order, status, timeline };
        }
        return order;
      })
    );
  };

  const removeOrder = (orderId) => {
    setOrders(prevOrders => prevOrders.filter(order => order.orderId !== orderId));
  };

  // Request return for an order
  const requestReturn = async (orderId, returnReason, returnedItems) => {
    try {
      const token = localStorage.getItem('token');
      const response = await API.put(`/orders/${orderId}/return`, {
        returnReason,
        returnedItems
      }, {
        headers: { 'x-auth-token': token }
      });
      
      if (response.data.success) {
        // Update the order in state with return info
        setOrders(prevOrders =>
          prevOrders.map(order =>
            order.orderId === orderId
              ? { ...order, returnStatus: response.data.order.returnStatus, returnReason: response.data.order.returnReason }
              : order
          )
        );
        return { success: true, message: response.data.message };
      }
    } catch (error) {
      console.error('Error requesting return:', error);
      return { success: false, message: error.response?.data?.message || 'Failed to request return' };
    }
  };

  // Fetch all orders (for admin)
  const fetchAllOrders = async () => {
    try {
      const response = await API.get('/orders');
      if (response.data.success) {
        // Transform orders for local use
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
        setOrders(transformedOrders);
        return transformedOrders;
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
    return [];
  };

  // Fetch customer orders (for customers viewing their orders)
  const fetchCustomerOrders = async (customerId) => {
    try {
      const response = await API.get(`/orders/customer/${customerId}`);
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
          customerId: order.customerId,
          customerName: order.customerName
        }));
        setOrders(transformedOrders);
        return transformedOrders;
      }
    } catch (error) {
      console.error('Error fetching customer orders:', error);
    }
    return [];
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        showCart,
        setShowCart,
        cartNotification,
        setCartNotification,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        getCartTotal,
        getCartItemCount,
        deliveryAddress,
        setDeliveryAddress,
        placeOrder,
        orders,
        updateOrderStatus,
        removeOrder,
        requestReturn,
        fetchAllOrders,
        fetchCustomerOrders,
        quantities,
        setQuantities
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

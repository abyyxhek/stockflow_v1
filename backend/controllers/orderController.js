const Order = require('../models/Order');
const Product = require('../models/Product');
const Movement = require('../models/Movement');

// Create a new order
exports.createOrder = async (req, res) => {
  try {
    const { customerId, customerName, customerEmail, items, totalAmount, deliveryAddress, paymentMethod, paymentStatus, razorpayOrderId, razorpayPaymentId } = req.body;

    // Generate order ID
    const orderId = 'ORD' + Date.now().toString().slice(-8);

    // Calculate estimated delivery (3 days from now)
    const estimatedDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

    // Create timeline
    const timeline = [
      { status: 'Order Placed', date: new Date(), completed: true },
      { status: 'Processing', date: null, completed: false },
      { status: 'Shipped', date: null, completed: false },
      { status: 'Out for Delivery', date: null, completed: false },
      { status: 'Delivered', date: null, completed: false }
    ];

    // Create the order - convert customerId to mongoose ObjectId
    const mongoose = require('mongoose');
    
    // Validate and convert customerId to ObjectId
    let customerObjectId;
    try {
      if (mongoose.Types.ObjectId.isValid(customerId)) {
        customerObjectId = new mongoose.Types.ObjectId(customerId);
      } else {
        // If customerId is not a valid ObjectId, create a placeholder
        // This handles cases where 'guest' or custom IDs are passed
        customerObjectId = new mongoose.Types.ObjectId();
      }
    } catch (err) {
      customerObjectId = new mongoose.Types.ObjectId();
    }
    
    const order = new Order({
      orderId,
      customerId: customerObjectId,
      customerName,
      customerEmail,
      items,
      totalAmount,
      deliveryAddress,
      paymentMethod: paymentMethod || 'Cash on Delivery',
      paymentStatus: paymentStatus || 'Pending',
      razorpayOrderId: razorpayOrderId || null,
      razorpayPaymentId: razorpayPaymentId || null,
      estimatedDelivery,
      timeline
    });

    await order.save();

    // Update product quantities (decrease stock)
    for (const item of items) {
      await Product.findByIdAndUpdate(
        item.productId,
        { $inc: { quantity: -item.quantity } }
      );

      // Create stock movement entry for the sale (Out)
      const movement = new Movement({
        type: 'Out',
        productId: item.productId,
        quantity: item.quantity,
        recordedBy: customerName || 'Customer Order',
        date: new Date()
      });
      await movement.save();
    }

    res.status(201).json({ success: true, order });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ success: false, message: 'Failed to create order', error: error.message });
  }
};

// Get all orders (for admin)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('customerId', 'name email')
      .populate('items.productId', 'name price')
      .sort({ orderDate: -1 });
    
    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error('Error getting orders:', error);
    res.status(500).json({ success: false, message: 'Failed to get orders', error: error.message });
  }
};

// Get orders by customer
exports.getCustomerOrders = async (req, res) => {
  try {
    const { customerId } = req.params;
    
    // Try to find orders by both string and ObjectId
    let orders = await Order.find({ customerId: customerId })
      .populate('items.productId', 'name price')
      .sort({ orderDate: -1});
    
    // If no orders found, try with mongoose ObjectId
    if (orders.length === 0) {
      const mongoose = require('mongoose');
      if (mongoose.Types.ObjectId.isValid(customerId)) {
        orders = await Order.find({ customerId: new mongoose.Types.ObjectId(customerId) })
          .populate('items.productId', 'name price')
          .sort({ orderDate: -1});
      }
    }
    
    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error('Error getting customer orders:', error);
    res.status(500).json({ success: false, message: 'Failed to get customer orders', error: error.message });
  }
};

// Get single order
exports.getOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const mongoose = require('mongoose');
    
    let order = null;
    
    // First, check if id is a valid MongoDB ObjectId
    if (mongoose.Types.ObjectId.isValid(id)) {
      try {
        order = await Order.findById(id)
          .populate('customerId', 'name email')
          .populate('items.productId', 'name price');
      } catch (err) {
        // If findById fails, we'll try orderId
        console.log('findById failed, trying orderId');
      }
    }
    
    // If not found by _id, try orderId (e.g., ORD98527969)
    if (!order) {
      order = await Order.findOne({ orderId: id })
        .populate('customerId', 'name email')
        .populate('items.productId', 'name price');
    }

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    
    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error('Error getting order:', error);
    res.status(500).json({ success: false, message: 'Failed to get order', error: error.message });
  }
};

// Update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findById(id);
    
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Update status and timeline
    order.status = status;
    order.timeline = order.timeline.map(item => {
      if (item.status === status) {
        return { ...item, completed: true, date: new Date() };
      }
      return item;
    });

    await order.save();

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ success: false, message: 'Failed to update order status', error: error.message });
  }
};

// Cancel order
exports.cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id);
    
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    if (order.status !== 'Processing') {
      return res.status(400).json({ success: false, message: 'Cannot cancel order that is already processed' });
    }

    // Restore product quantities
    for (const item of order.items) {
      await Product.findByIdAndUpdate(
        item.productId,
        { $inc: { quantity: item.quantity } }
      );

      // Create stock movement entry for the return (In)
      const movement = new Movement({
        type: 'In',
        productId: item.productId,
        quantity: item.quantity,
        recordedBy: 'Order Cancelled - Stock Returned',
        date: new Date()
      });
      await movement.save();
    }

    order.status = 'Cancelled';
    order.timeline = order.timeline.map(item => {
      if (item.status === 'Cancelled') {
        return { ...item, completed: true, date: new Date() };
      }
      return item;
    });

    await order.save();

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error('Error cancelling order:', error);
    res.status(500).json({ success: false, message: 'Failed to cancel order', error: error.message });
  }
};

// Request return for an order
exports.requestReturn = async (req, res) => {
  try {
    const { id } = req.params;
    const { returnReason, returnedItems } = req.body;

    const order = await Order.findById(id);
    
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Can only return delivered orders
    if (order.status !== 'Delivered') {
      return res.status(400).json({ success: false, message: 'Can only return delivered orders' });
    }

    // Check if already returned
    if (order.returnStatus && order.returnStatus !== 'None') {
      return res.status(400).json({ success: false, message: 'Return already requested for this order' });
    }

    order.returnStatus = 'Return Requested';
    order.returnReason = returnReason;
    order.returnedItems = returnedItems || [];
    order.returnDate = new Date();

    await order.save();

    res.status(200).json({ success: true, order, message: 'Return request submitted successfully' });
  } catch (error) {
    console.error('Error requesting return:', error);
    res.status(500).json({ success: false, message: 'Failed to request return', error: error.message });
  }
};

// Process return (approve/reject) - for admin
exports.processReturn = async (req, res) => {
  try {
    const { id } = req.params;
    const { action, adminNotes } = req.body; // action: 'approve' or 'reject'

    const order = await Order.findById(id);
    
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    if (order.returnStatus !== 'Return Requested') {
      return res.status(400).json({ success: false, message: 'No return request to process' });
    }

    if (action === 'approve') {
      order.returnStatus = 'Return Approved';
      
      // Restore product quantities for returned items
      for (const item of order.returnedItems) {
        if (item.productId) {
          await Product.findByIdAndUpdate(
            item.productId,
            { $inc: { quantity: item.quantity } }
          );

          // Create stock movement entry for the returned items (In)
          const movement = new Movement({
            type: 'In',
            productId: item.productId,
            quantity: item.quantity,
            recordedBy: 'Return Approved - Stock Returned',
            date: new Date()
          });
          await movement.save();
        }
      }
    } else if (action === 'reject') {
      order.returnStatus = 'Return Rejected';
      order.returnedItems = [];
    }

    await order.save();

    res.status(200).json({ success: true, order, message: `Return ${action}ed successfully` });
  } catch (error) {
    console.error('Error processing return:', error);
    res.status(500).json({ success: false, message: 'Failed to process return', error: error.message });
  }
};

// Confirm order (Admin confirms the order)
exports.confirmOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id);
    
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Can only confirm processing orders
    if (order.status !== 'Processing') {
      return res.status(400).json({ success: false, message: 'Can only confirm processing orders' });
    }

    order.status = 'Confirmed';
    order.confirmedDate = new Date();
    order.timeline = order.timeline.map(item => {
      if (item.status === 'Confirmed') {
        return { ...item, completed: true, date: new Date() };
      }
      if (item.status === 'Processing' && !item.completed) {
        return { ...item, completed: true, date: new Date() };
      }
      return item;
    });

    await order.save();

    res.status(200).json({ success: true, order, message: 'Order confirmed successfully' });
  } catch (error) {
    console.error('Error confirming order:', error);
    res.status(500).json({ success: false, message: 'Failed to confirm order', error: error.message });
  }
};

// Ship order (Admin marks order as shipped)
exports.shipOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { trackingNumber, carrier } = req.body;

    const order = await Order.findById(id);
    
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Can only ship confirmed orders
    if (order.status !== 'Confirmed') {
      return res.status(400).json({ success: false, message: 'Can only ship confirmed orders' });
    }

    order.status = 'Shipped';
    order.trackingNumber = trackingNumber || null;
    order.carrier = carrier || null;
    order.shippedDate = new Date();
    order.timeline = order.timeline.map(item => {
      if (item.status === 'Shipped') {
        return { ...item, completed: true, date: new Date() };
      }
      return item;
    });

    await order.save();

    res.status(200).json({ success: true, order, message: 'Order shipped successfully' });
  } catch (error) {
    console.error('Error shipping order:', error);
    res.status(500).json({ success: false, message: 'Failed to ship order', error: error.message });
  }
};

// Mark order as out for delivery
exports.outForDelivery = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id);
    
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Can only mark shipped orders as out for delivery
    if (order.status !== 'Shipped') {
      return res.status(400).json({ success: false, message: 'Can only mark shipped orders as out for delivery' });
    }

    order.status = 'Out for Delivery';
    order.timeline = order.timeline.map(item => {
      if (item.status === 'Out for Delivery') {
        return { ...item, completed: true, date: new Date() };
      }
      return item;
    });

    await order.save();

    res.status(200).json({ success: true, order, message: 'Order marked as out for delivery' });
  } catch (error) {
    console.error('Error updating order:', error);
    res.status(500).json({ success: false, message: 'Failed to update order', error: error.message });
  }
};

// Mark order as delivered
exports.deliverOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id);
    
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Can only deliver orders that are out for delivery
    if (order.status !== 'Out for Delivery') {
      return res.status(400).json({ success: false, message: 'Can only deliver orders that are out for delivery' });
    }

    order.status = 'Delivered';
    order.deliveredDate = new Date();
    order.timeline = order.timeline.map(item => {
      if (item.status === 'Delivered') {
        return { ...item, completed: true, date: new Date() };
      }
      return item;
    });

    await order.save();

    res.status(200).json({ success: true, order, message: 'Order delivered successfully' });
  } catch (error) {
    console.error('Error delivering order:', error);
    res.status(500).json({ success: false, message: 'Failed to deliver order', error: error.message });
  }
};

// Get orders by status (Admin filter)
exports.getOrdersByStatus = async (req, res) => {
  try {
    const { status } = req.params;
    const { page = 1, limit = 10 } = req.query;
    
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const orders = await Order.find({ status })
      .populate('customerId', 'name email phone')
      .populate('items.productId', 'name price image')
      .sort({ orderDate: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Order.countDocuments({ status });

    res.status(200).json({ 
      success: true, 
      count: orders.length,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
      orders 
    });
  } catch (error) {
    console.error('Error getting orders by status:', error);
    res.status(500).json({ success: false, message: 'Failed to get orders', error: error.message });
  }
};

// Update order (for sales staff)
exports.updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { returnStatus, returnDate } = req.body;
    const mongoose = require('mongoose');

    // Validate returnStatus if provided
    const validReturnStatuses = ['Pending', 'Approved', 'Rejected', 'Completed', 'Return Completed'];
    if (returnStatus && !validReturnStatuses.includes(returnStatus)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid return status. Must be one of: ' + validReturnStatuses.join(', ') 
      });
    }

    // Validate returnDate if provided
    if (returnDate && isNaN(Date.parse(returnDate))) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid return date format' 
      });
    }

    let order = null;
    
    // First, check if id is a valid MongoDB ObjectId
    if (mongoose.Types.ObjectId.isValid(id)) {
      try {
        order = await Order.findById(id);
      } catch (err) {
        console.log('findById failed, trying orderId');
      }
    }
    
    // If not found by _id, try orderId (e.g., ORD98527969)
    if (!order) {
      order = await Order.findOne({ orderId: id });
    }
    
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Update fields
    if (returnStatus) order.returnStatus = returnStatus;
    if (returnDate) order.returnDate = returnDate;

    await order.save();

    res.status(200).json({ success: true, order, message: 'Order updated successfully' });
  } catch (error) {
    console.error('Error updating order:', error);
    res.status(500).json({ success: false, message: 'Failed to update order', error: error.message });
  }
};

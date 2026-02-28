const User = require('../models/User');
const Order = require('../models/Order');
const bcrypt = require('bcryptjs');

// Get all customers
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await User.find({ role: 'Customer' })
      .select('-password')
      .sort({ createdAt: -1 });
    
    res.status(200).json({ 
      success: true, 
      count: customers.length,
      customers 
    });
  } catch (error) {
    console.error('Error getting customers:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to get customers', 
      error: error.message 
    });
  }
};

// Get single customer by ID
exports.getCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    
    const customer = await User.findById(id)
      .select('-password');
    
    if (!customer || customer.role !== 'Customer') {
      return res.status(404).json({ 
        success: false, 
        message: 'Customer not found' 
      });
    }
    
    res.status(200).json({ success: true, customer });
  } catch (error) {
    console.error('Error getting customer:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to get customer', 
      error: error.message 
    });
  }
};

// Create new customer
exports.createCustomer = async (req, res) => {
  try {
    const { username, email, phone, address, password } = req.body;

    // Check if username already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        message: 'Username already exists' 
      });
    }

    // Check if email already exists
    if (email) {
      const existingEmail = await User.findOne({ email });
      if (existingEmail) {
        return res.status(400).json({ 
          success: false, 
          message: 'Email already exists' 
        });
      }
    }

    // Generate customer ID
    const customerId = 'CUS' + Date.now().toString().slice(-6);

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const customer = new User({
      userId: customerId,
      username,
      email,
      phone,
      address: address || {},
      password: hashedPassword,
      role: 'Customer'
    });

    await customer.save();

    // Return user without password
    const customerResponse = customer.toObject();
    delete customerResponse.password;

    res.status(201).json({ 
      success: true, 
      message: 'Customer created successfully',
      customer: customerResponse 
    });
  } catch (error) {
    console.error('Error creating customer:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to create customer', 
      error: error.message 
    });
  }
};

// Update customer
exports.updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { email, phone, address, username } = req.body;

    const customer = await User.findById(id);
    
    if (!customer || customer.role !== 'Customer') {
      return res.status(404).json({ 
        success: false, 
        message: 'Customer not found' 
      });
    }

    // Check if username is being changed and if it already exists
    if (username && username !== customer.username) {
      const existingUsername = await User.findOne({ username });
      if (existingUsername) {
        return res.status(400).json({ 
          success: false, 
          message: 'Username already exists' 
        });
      }
      customer.username = username;
    }

    // Check if email is being changed and if it already exists
    if (email && email !== customer.email) {
      const existingEmail = await User.findOne({ email });
      if (existingEmail) {
        return res.status(400).json({ 
          success: false, 
          message: 'Email already exists' 
        });
      }
      customer.email = email;
    }

    // Update other fields
    if (phone) customer.phone = phone;
    if (address) {
      customer.address = {
        ...customer.address.toObject(),
        ...address
      };
    }

    await customer.save();

    const customerResponse = customer.toObject();
    delete customerResponse.password;

    res.status(200).json({ 
      success: true, 
      message: 'Customer updated successfully',
      customer: customerResponse 
    });
  } catch (error) {
    console.error('Error updating customer:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to update customer', 
      error: error.message 
    });
  }
};

// Delete customer
exports.deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await User.findById(id);
    
    if (!customer || customer.role !== 'Customer') {
      return res.status(404).json({ 
        success: false, 
        message: 'Customer not found' 
      });
    }

    // Check if customer has any orders
    const orderCount = await Order.countDocuments({ customerId: id });
    if (orderCount > 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Cannot delete customer with existing orders' 
      });
    }

    await User.findByIdAndDelete(id);

    res.status(200).json({ 
      success: true, 
      message: 'Customer deleted successfully' 
    });
  } catch (error) {
    console.error('Error deleting customer:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to delete customer', 
      error: error.message 
    });
  }
};

// Get customer's order history
exports.getCustomerOrders = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, startDate, endDate, page = 1, limit = 10 } = req.query;

    const customer = await User.findById(id);
    if (!customer || customer.role !== 'Customer') {
      return res.status(404).json({ 
        success: false, 
        message: 'Customer not found' 
      });
    }

    // Build query
    let query = { customerId: id };
    
    if (status) {
      query.status = status;
    }
    
    if (startDate || endDate) {
      query.orderDate = {};
      if (startDate) query.orderDate.$gte = new Date(startDate);
      if (endDate) query.orderDate.$lte = new Date(endDate);
    }

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const orders = await Order.find(query)
      .populate('items.productId', 'name price image')
      .sort({ orderDate: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Order.countDocuments(query);

    res.status(200).json({ 
      success: true, 
      count: orders.length,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
      orders 
    });
  } catch (error) {
    console.error('Error getting customer orders:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to get customer orders', 
      error: error.message 
    });
  }
};

// Get customer statistics
exports.getCustomerStats = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await User.findById(id);
    if (!customer || customer.role !== 'Customer') {
      return res.status(404).json({ 
        success: false, 
        message: 'Customer not found' 
      });
    }

    // Get order statistics
    const totalOrders = await Order.countDocuments({ customerId: id });
    const totalSpent = await Order.aggregate([
      { $match: { customerId: customer._id } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    const ordersByStatus = await Order.aggregate([
      { $match: { customerId: customer._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const pendingOrders = await Order.countDocuments({ 
      customerId: id, 
      status: { $in: ['Processing', 'Confirmed', 'Shipped', 'Out for Delivery'] }
    });

    const deliveredOrders = await Order.countDocuments({ 
      customerId: id, 
      status: 'Delivered' 
    });

    res.status(200).json({
      success: true,
      stats: {
        totalOrders,
        totalSpent: totalSpent[0]?.total || 0,
        pendingOrders,
        deliveredOrders,
        ordersByStatus: ordersByStatus.reduce((acc, item) => {
          acc[item._id] = item.count;
          return acc;
        }, {})
      }
    });
  } catch (error) {
    console.error('Error getting customer stats:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to get customer statistics', 
      error: error.message 
    });
  }
};

// Search customers
exports.searchCustomers = async (req, res) => {
  try {
    const { q, page = 1, limit = 20 } = req.query;

    if (!q) {
      return res.status(400).json({ 
        success: false, 
        message: 'Search query is required' 
      });
    }

    const searchQuery = {
      role: 'Customer',
      $or: [
        { username: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } },
        { phone: { $regex: q, $options: 'i' } },
        { 'address.city': { $regex: q, $options: 'i' } }
      ]
    };

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const customers = await User.find(searchQuery)
      .select('-password')
      .skip(skip)
      .limit(parseInt(limit));

    const total = await User.countDocuments(searchQuery);

    res.status(200).json({
      success: true,
      count: customers.length,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
      customers
    });
  } catch (error) {
    console.error('Error searching customers:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to search customers', 
      error: error.message 
    });
  }
};

// Change customer password
exports.changePassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { currentPassword, newPassword } = req.body;

    const customer = await User.findById(id);
    
    if (!customer || customer.role !== 'Customer') {
      return res.status(404).json({ 
        success: false, 
        message: 'Customer not found' 
      });
    }

    // Verify current password
    const isMatch = await bcrypt.compare(currentPassword, customer.password);
    if (!isMatch) {
      return res.status(400).json({ 
        success: false, 
        message: 'Current password is incorrect' 
      });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    customer.password = await bcrypt.hash(newPassword, salt);

    await customer.save();

    res.status(200).json({ 
      success: true, 
      message: 'Password changed successfully' 
    });
  } catch (error) {
    console.error('Error changing password:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to change password', 
      error: error.message 
    });
  }
};

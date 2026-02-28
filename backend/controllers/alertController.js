const AlertThreshold = require('../models/AlertThreshold');
const Notification = require('../models/Notification');
const Product = require('../models/Product');
const User = require('../models/User');

// @desc    Get user's alert thresholds
exports.getThresholds = async (req, res) => {
  try {
    const thresholds = await AlertThreshold.find({ userId: req.user.id })
      .populate('productId', 'name productId');
    res.json(thresholds);
  } catch (err) {
    res.status(500).json({ msg: 'Server error fetching thresholds' });
  }
};

// @desc    Create new alert threshold
exports.createThreshold = async (req, res) => {
  try {
    const { productId, threshold, notifyEmail } = req.body;

    // Check if threshold already exists for this product/user
    const existing = await AlertThreshold.findOne({
      userId: req.user.id,
      productId: productId || null
    });

    if (existing) {
      return res.status(400).json({ msg: 'Threshold already exists for this product' });
    }

    const newThreshold = new AlertThreshold({
      userId: req.user.id,
      productId: productId || null,
      threshold,
      notifyEmail: notifyEmail || false
    });

    await newThreshold.save();
    res.status(201).json({ msg: 'Threshold created successfully', threshold: newThreshold });
  } catch (err) {
    res.status(500).json({ msg: 'Server error creating threshold' });
  }
};

// @desc    Update alert threshold
exports.updateThreshold = async (req, res) => {
  try {
    const { threshold, notifyEmail, isActive } = req.body;
    
    const alertThreshold = await AlertThreshold.findById(req.params.id);
    
    if (!alertThreshold) {
      return res.status(404).json({ msg: 'Threshold not found' });
    }

    // Check ownership
    if (alertThreshold.userId.toString() !== req.user.id) {
      return res.status(403).json({ msg: 'Access denied' });
    }

    if (threshold !== undefined) alertThreshold.threshold = threshold;
    if (notifyEmail !== undefined) alertThreshold.notifyEmail = notifyEmail;
    if (isActive !== undefined) alertThreshold.isActive = isActive;

    await alertThreshold.save();
    res.json({ msg: 'Threshold updated successfully', threshold: alertThreshold });
  } catch (err) {
    res.status(500).json({ msg: 'Server error updating threshold' });
  }
};

// @desc    Delete alert threshold
exports.deleteThreshold = async (req, res) => {
  try {
    const alertThreshold = await AlertThreshold.findById(req.params.id);
    
    if (!alertThreshold) {
      return res.status(404).json({ msg: 'Threshold not found' });
    }

    // Check ownership
    if (alertThreshold.userId.toString() !== req.user.id) {
      return res.status(403).json({ msg: 'Access denied' });
    }

    await AlertThreshold.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Threshold deleted successfully' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error deleting threshold' });
  }
};

// @desc    Get user's notifications
exports.getNotifications = async (req, res) => {
  try {
    const { page = 1, limit = 20, unreadOnly = false } = req.query;
    
    const query = { userId: req.user.id };
    if (unreadOnly === 'true') {
      query.isRead = false;
    }

    const notifications = await Notification.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('productId', 'name productId');

    const total = await Notification.countDocuments(query);
    const unreadCount = await Notification.countDocuments({ userId: req.user.id, isRead: false });

    res.json({
      notifications,
      total,
      unreadCount,
      pages: Math.ceil(total / limit),
      currentPage: page
    });
  } catch (err) {
    res.status(500).json({ msg: 'Server error fetching notifications' });
  }
};

// @desc    Mark notification as read
exports.markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);
    
    if (!notification) {
      return res.status(404).json({ msg: 'Notification not found' });
    }

    // Check ownership
    if (notification.userId.toString() !== req.user.id) {
      return res.status(403).json({ msg: 'Access denied' });
    }

    notification.isRead = true;
    notification.readAt = new Date();
    await notification.save();

    res.json({ msg: 'Notification marked as read', notification });
  } catch (err) {
    res.status(500).json({ msg: 'Server error marking notification as read' });
  }
};

// @desc    Mark all notifications as read
exports.markAllAsRead = async (req, res) => {
  try {
    await Notification.markAllAsRead(req.user.id);
    res.json({ msg: 'All notifications marked as read' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error marking notifications as read' });
  }
};

// @desc    Delete notification
exports.deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);
    
    if (!notification) {
      return res.status(404).json({ msg: 'Notification not found' });
    }

    // Check ownership
    if (notification.userId.toString() !== req.user.id) {
      return res.status(403).json({ msg: 'Access denied' });
    }

    await Notification.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Notification deleted successfully' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error deleting notification' });
  }
};

// @desc    Get all low stock products (for dashboard)
exports.getLowStockProducts = async (req, res) => {
  try {
    const products = await Product.find();
    
    // Get global threshold or use default 10
    const globalThreshold = await AlertThreshold.findOne({ 
      userId: req.user.id, 
      productId: null,
      isActive: true 
    });
    
    const defaultThreshold = globalThreshold ? globalThreshold.threshold : 10;

    // Get product-specific thresholds
    const productThresholds = await AlertThreshold.find({
      userId: req.user.id,
      productId: { $ne: null },
      isActive: true
    });

    const thresholdMap = new Map(
      productThresholds.map(t => [t.productId.toString(), t.threshold])
    );

    const lowStockProducts = products.filter(p => {
      const threshold = thresholdMap.get(p._id.toString()) || defaultThreshold;
      return p.quantity < threshold;
    }).map(p => {
      const threshold = thresholdMap.get(p._id.toString()) || defaultThreshold;
      return {
        ...p.toObject(),
        minStockLevel: threshold,
        stockStatus: p.quantity === 0 ? 'out_of_stock' : 'low_stock'
      };
    });

    res.json({
      count: lowStockProducts.length,
      defaultThreshold,
      products: lowStockProducts
    });
  } catch (err) {
    res.status(500).json({ msg: 'Server error fetching low stock products' });
  }
};

// @desc    Check stock levels and create notifications (called after stock updates)
exports.checkAndNotifyLowStock = async (userId, productId, newQuantity) => {
  try {
    const product = await Product.findById(productId);
    if (!product) return;

    // Get global threshold or use default 10
    const globalThreshold = await AlertThreshold.findOne({ 
      userId, 
      productId: null,
      isActive: true 
    });
    const defaultThreshold = globalThreshold ? globalThreshold.threshold : 10;

    // Get product-specific threshold
    const productThreshold = await AlertThreshold.findOne({
      userId,
      productId: productId,
      isActive: true
    });

    const threshold = productThreshold ? productThreshold.threshold : defaultThreshold;

    // Check if stock is below threshold
    if (newQuantity < threshold) {
      // Check if notification already exists (unread) for this product
      const existingNotification = await Notification.findOne({
        userId,
        productId,
        type: 'low_stock',
        isRead: false
      });

      if (!existingNotification) {
        // Create new notification
        await Notification.create({
          userId,
          type: 'low_stock',
          title: 'Low Stock Alert',
          message: `${product.name} (${product.productId}) has only ${newQuantity} units remaining. Minimum stock level is ${threshold}.`,
          productId,
          actionUrl: '/products'
        });
      }
    }
  } catch (err) {
    console.error('Error checking low stock:', err);
  }
};

// @desc    Get unread notification count
exports.getUnreadCount = async (req, res) => {
  try {
    const count = await Notification.getUnreadCount(req.user.id);
    res.json({ unreadCount: count });
  } catch (err) {
    res.status(500).json({ msg: 'Server error fetching unread count' });
  }
};

// @desc    Get all expiring products (for dashboard)
exports.getExpiringProducts = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const thresholdDate = new Date();
    thresholdDate.setDate(thresholdDate.getDate() + parseInt(days));
    
    const products = await Product.find({
      expireDate: { $ne: null },
      expireDate: { $lte: thresholdDate },
      quantity: { $gt: 0 }
    }).sort({ expireDate: 1 });
    
    const now = new Date();
    const expiringProducts = products.map(p => {
      const daysUntilExpiry = Math.ceil((new Date(p.expireDate) - now) / (1000 * 60 * 60 * 24));
      let status = 'ok';
      if (daysUntilExpiry <= 0) status = 'expired';
      else if (daysUntilExpiry <= 7) status = 'critical';
      else if (daysUntilExpiry <= 14) status = 'warning';
      else if (daysUntilExpiry <= 30) status = 'soon';
      
      return {
        ...p.toObject(),
        daysUntilExpiry,
        status
      };
    });
    
    res.json({
      count: expiringProducts.length,
      products: expiringProducts
    });
  } catch (err) {
    res.status(500).json({ msg: 'Server error fetching expiring products' });
  }
};

// @desc    Check and create notifications for expiring products
exports.checkAndNotifyExpiring = async (userId) => {
  try {
    const thresholdDate = new Date();
    thresholdDate.setDate(thresholdDate.getDate() + 30); // 30 days threshold
    
    const products = await Product.find({
      expireDate: { $ne: null },
      expireDate: { $lte: thresholdDate },
      quantity: { $gt: 0 }
    });
    
    const now = new Date();
    
    for (const product of products) {
      const daysUntilExpiry = Math.ceil((new Date(product.expireDate) - now) / (1000 * 60 * 60 * 24));
      
      // Only notify for products expiring within 30 days
      if (daysUntilExpiry <= 30 && daysUntilExpiry >= 0) {
        // Check if notification already exists (unread) for this product
        const existingNotification = await Notification.findOne({
          userId,
          productId: product._id,
          type: 'expiry',
          isRead: false
        });
        
        if (!existingNotification) {
          let title, message;
          if (daysUntilExpiry <= 0) {
            title = 'Product Expired';
            message = `${product.name} (${product.productId}) has expired on ${new Date(product.expireDate).toLocaleDateString()}.`;
          } else if (daysUntilExpiry <= 7) {
            title = 'Critical: Product Expiring Soon';
            message = `${product.name} (${product.productId}) will expire in ${daysUntilExpiry} days on ${new Date(product.expireDate).toLocaleDateString()}.`;
          } else {
            title = 'Product Expiring';
            message = `${product.name} (${product.productId}) will expire in ${daysUntilExpiry} days on ${new Date(product.expireDate).toLocaleDateString()}.`;
          }
          
          await Notification.create({
            userId,
            type: 'expiry',
            title,
            message,
            productId: product._id,
            actionUrl: '/products'
          });
        }
      }
    }
  } catch (err) {
    console.error('Error checking expiring products:', err);
  }
};

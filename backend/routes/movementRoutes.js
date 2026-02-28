const express = require('express');
const router = express.Router();
const Movement = require('../models/Movement');
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const alertController = require('../controllers/alertController');

// @route   GET api/movements
// @desc    Get all stock movements
router.get('/', auth, async (req, res) => {
  try {
    const movements = await Movement.find().populate('productId', 'name productId').sort({ date: -1 });
    res.json(movements);
  } catch (err) {
    res.status(500).json({ msg: "Server Error fetching movements" });
  }
});

// @route   POST api/movements
// @desc    Create a stock movement (In or Out)
router.post('/', auth, async (req, res) => {
  try {
    const { type, productId, quantity } = req.body;
    
    // Get product details
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ msg: 'Product not found' });

    const previousQuantity = product.quantity;

    // Update product quantity
    if (type === 'In') {
      product.quantity += parseInt(quantity);
    } else if (type === 'Out') {
      if (product.quantity < quantity) {
        return res.status(400).json({ msg: 'Insufficient stock' });
      }
      product.quantity -= parseInt(quantity);
    }
    
    await product.save();

    // Create movement record
    const movement = new Movement({
      type,
      productId,
      quantity: parseInt(quantity),
      recordedBy: req.user.username || 'Unknown'
    });

    await movement.save();

    // Check for low stock and create notification (only for Admin and Manager)
    const userRole = req.user.role;
    if (userRole === 'Admin' || userRole === 'Manager') {
      // Get all Admin/Manager users
      const User = require('../models/User');
      const managers = await User.find({ role: { $in: ['Admin', 'Manager'] } });
      
      // Check each manager's thresholds and create notifications
      for (const manager of managers) {
        await alertController.checkAndNotifyLowStock(manager._id, productId, product.quantity);
      }
    }

    res.status(201).json({ msg: 'Movement recorded successfully', movement });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;

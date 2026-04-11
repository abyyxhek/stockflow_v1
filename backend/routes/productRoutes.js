const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const productController = require('../controllers/productController');
const alertController = require('../controllers/alertController');
const auth = require('../middleware/auth'); // Middleware for token validation

// Middleware wrapper for authorize
const authorize = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ msg: 'User not authenticated' });
    }
    console.log('User role:', req.user.role, 'Required roles:', roles);
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ msg: `Access denied. Your role '${req.user.role}' is not in [${roles.join(', ')}]` });
    }
    next();
  };
};

// @route   POST api/products/add
// @desc    Add a new product
router.post('/add', auth, authorize(['PurchaseStaff', 'Manager']), productController.addProduct);

// @route   GET api/products
// @desc    Get all products
router.get('/', auth, productController.getProducts);

// @route   GET api/products/:id
// @desc    Get single product
router.get('/:id', auth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ msg: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ msg: 'Server Error' });
  }
});

// @route   PUT api/products/update-stock
// @desc    Update stock levels
router.put('/update-stock', auth, productController.updateStock);

// @route   PUT api/products/:id
// @desc    Update product details
router.put('/:id', auth, authorize(['Admin', 'Manager', 'PurchaseStaff', 'SalesStaff']), productController.updateProduct);

// @route   DELETE api/products/:id
// @desc    Delete product by MongoDB _id
router.delete('/:id', auth, authorize(['Admin']), productController.deleteProduct);

// @route   POST api/products/check-expiring
// @desc    Check and create notifications for expiring products
router.post('/check-expiring', auth, async (req, res) => {
  try {
    await alertController.checkAndNotifyExpiring(req.user.id);
    res.json({ msg: 'Expiry check completed' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error checking expiring products' });
  }
});

module.exports = router;

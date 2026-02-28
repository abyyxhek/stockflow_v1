const express = require('express');
const router = express.Router();
const { generateReport } = require('../controllers/reportController');
const auth = require('../middleware/auth');
const Product = require('../models/Product');

// Middleware wrapper for authorize
const authorize = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ msg: 'User not authenticated' });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ msg: 'Access denied' });
    }
    next();
  };
};

// @route   POST api/reports/generate
// @desc    Generate a new stock report (Manager Activity)
router.post('/generate', auth, generateReport); // [cite: 145]

// @route   GET api/manager/stock-summary
// @desc    Get total stock value and count (Manager Only)
router.get('/stock-summary', auth, authorize(['Manager', 'Admin']), async (req, res) => {
    try {
        const products = await Product.find();
        
        const totalItems = products.length;
        const totalValue = products.reduce((acc, item) => acc + (item.price * item.quantity), 0);

        res.json({
            success: true,
            summary: {
                totalProductTypes: totalItems,
                totalInventoryValue: totalValue,
                timestamp: new Date()
            }
        });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;


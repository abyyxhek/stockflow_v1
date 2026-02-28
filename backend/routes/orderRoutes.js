const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const orderController = require('../controllers/orderController');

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

// Create a new order
router.post('/', auth, orderController.createOrder);

// Get all orders (for admin and customers)
router.get('/', auth, orderController.getAllOrders);

// Get orders by customer
router.get('/customer/:customerId', auth, orderController.getCustomerOrders);

// Get single order
router.get('/:id', auth, orderController.getOrder);

// Update order status
router.put('/:id/status', auth, authorize(['Admin']), orderController.updateOrderStatus);

// Cancel order
router.put('/:id/cancel', auth, orderController.cancelOrder);

// Request return for an order
router.put('/:id/return', auth, orderController.requestReturn);

// Process return (admin only)
router.put('/:id/process-return', auth, authorize(['Admin']), orderController.processReturn);

// Confirm order (admin only)
router.put('/:id/confirm', auth, authorize(['Admin']), orderController.confirmOrder);

// Ship order (admin only)
router.put('/:id/ship', auth, authorize(['Admin']), orderController.shipOrder);

// Mark order as out for delivery (admin only)
router.put('/:id/out-for-delivery', auth, authorize(['Admin']), orderController.outForDelivery);

// Mark order as delivered (admin only)
router.put('/:id/deliver', auth, authorize(['Admin']), orderController.deliverOrder);

// Get orders by status (admin only)
router.get('/status/:status', auth, authorize(['Admin']), orderController.getOrdersByStatus);

module.exports = router;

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
    console.log('User role:', req.user.role, 'Required roles:', roles);
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ msg: `Access denied. Your role '${req.user.role}' is not in [${roles.join(', ')}]` });
    }
    next();
  };
};

// Create a new order (admin, manager, and sales staff can create orders)
router.post('/', auth, authorize(['Admin', 'Manager', 'SalesStaff']), orderController.createOrder);

// Get all orders (for admin, sales staff, purchase staff, and customers)
router.get('/', auth, authorize(['Admin', 'Manager', 'SalesStaff', 'PurchaseStaff']), orderController.getAllOrders);

// Get orders by customer
router.get('/customer/:customerId', auth, orderController.getCustomerOrders);

// Get single order (admin, manager, and sales staff can view orders)
router.get('/:id', auth, authorize(['Admin', 'Manager', 'SalesStaff']), orderController.getOrder);

// Update order status
router.put('/:id/status', auth, authorize(['Admin']),
orderController.updateOrderStatus);

// Cancel order
router.put('/:id/cancel', auth, authorize(['Admin', 'Manager']), orderController.cancelOrder);

// Request return for an order
router.put('/:id/return', auth, authorize(['Admin', 'Manager', 'SalesStaff', 'Customer']), orderController.requestReturn);

// Process return (admin and sales staff)
router.put('/:id/process-return', auth, authorize(['Admin', 'SalesStaff']), orderController.processReturn);

// Update order (sales staff can update)
router.put('/:id', auth, authorize(['Admin', 'SalesStaff']), orderController.updateOrder);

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

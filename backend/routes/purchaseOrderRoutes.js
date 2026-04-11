const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const purchaseOrderController = require('../controllers/purchaseOrderController');

// Middleware wrapper for authorize
const authorize = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ msg: 'User not authenticated' });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ msg: `Access denied. Role '${req.user.role}' does not have permission.` });
    }
    next();
  };
};

// Routes - Order matters! More specific routes first

// Get PO statistics
router.get('/statistics', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), purchaseOrderController.getPOStatistics);

// Get all purchase orders
router.get('/', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), purchaseOrderController.getAllPurchaseOrders);

// Create a new purchase order
router.post('/', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), purchaseOrderController.createPurchaseOrder);

// Get single purchase order
router.get('/:id', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), purchaseOrderController.getPurchaseOrder);

// Update purchase order
router.put('/:id', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), purchaseOrderController.updatePurchaseOrder);

// Update purchase order status
router.put('/:id/status', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), purchaseOrderController.updateStatus);

// Receive items from purchase order
router.put('/:id/receive', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), purchaseOrderController.receiveItems);

// Add payment to purchase order
router.post('/:id/payments', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), purchaseOrderController.addPayment);

// Update delivery tracking
router.put('/:id/delivery', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), purchaseOrderController.updateDeliveryTracking);

// Delete purchase order
router.delete('/:id', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), purchaseOrderController.deletePurchaseOrder);

module.exports = router;

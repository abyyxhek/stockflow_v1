const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const supplierController = require('../controllers/supplierController');

// Middleware wrapper for authorize
const authorize = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ msg: 'User not authenticated' });
    }
    // Debug logging
    console.log(`[SUPPLIER ROUTES] User Role: '${req.user.role}', Allowed Roles: [${roles.join(', ')}]`);
    console.log(`[SUPPLIER ROUTES] Role type: ${typeof req.user.role}, Roles array:`, roles);
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ msg: `Access denied. Role '${req.user.role}' does not have permission.` });
    }
    next();
  };
};

// Routes - Order matters! More specific routes first

// Get supplier performance summary
router.get('/performance', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), supplierController.getSupplierPerformance);

// Get all suppliers
router.get('/', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), supplierController.getSuppliers);

// Add new supplier
router.post('/', auth, authorize(['PurchaseStaff', 'Manager']), supplierController.addSupplier);

// Get single supplier with metrics
router.get('/:id', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), supplierController.getSupplier);

// Update supplier
router.put('/:id', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), supplierController.updateSupplier);

// Delete supplier
router.delete('/:id', auth, authorize(['Admin', 'Manager']), supplierController.deleteSupplier);

module.exports = router;

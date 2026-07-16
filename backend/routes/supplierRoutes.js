const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { authorize } = require('../middleware/auth');
const supplierController = require('../controllers/supplierController');
const { validateSupplier, handleValidationErrors } = require('../middleware/validation');

// Routes - Order matters! More specific routes first

// Get supplier performance summary
router.get('/performance', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), supplierController.getSupplierPerformance);

// Get all suppliers
router.get('/', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), supplierController.getSuppliers);

// Add new supplier
router.post('/', auth, authorize(['PurchaseStaff', 'Manager']), validateSupplier, handleValidationErrors, supplierController.addSupplier);

// Get single supplier with metrics
router.get('/:id', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), supplierController.getSupplier);

// Update supplier
router.put('/:id', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), validateSupplier, handleValidationErrors, supplierController.updateSupplier);

// Delete supplier
router.delete('/:id', auth, authorize(['Admin', 'Manager']), supplierController.deleteSupplier);

module.exports = router;

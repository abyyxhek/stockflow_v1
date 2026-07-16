const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { authorize } = require('../middleware/auth');
const customerController = require('../controllers/customerController');

// Get all customers (Admin and Manager only)
router.get('/', auth, authorize(['Admin', 'Manager']), customerController.getAllCustomers);

// Search customers (Admin and Manager only)
router.get('/search', auth, authorize(['Admin', 'Manager']), customerController.searchCustomers);

// Get single customer by ID
router.get('/:id', auth, customerController.getCustomer);

// Get customer statistics (Admin and Manager only)
router.get('/:id/stats', auth, authorize(['Admin', 'Manager']), customerController.getCustomerStats);

// Get customer's order history
router.get('/:id/orders', auth, customerController.getCustomerOrders);

// Create new customer (Public - for customer registration)
router.post('/', customerController.createCustomer);

// Update customer
router.put('/:id', auth, customerController.updateCustomer);

// Change password
router.put('/:id/password', auth, customerController.changePassword);

// Delete customer (Admin only)
router.delete('/:id', auth, authorize(['Admin']), customerController.deleteCustomer);

module.exports = router;

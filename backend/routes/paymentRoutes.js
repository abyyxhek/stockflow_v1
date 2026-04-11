const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { authorize } = require('../middleware/auth');
const paymentController = require('../controllers/paymentController');

// @route   POST /api/payment/create-order
// @desc    Create a Razorpay order
// @access  Private (Customer)
router.post('/create-order', auth, authorize(['Customer', 'Admin', 'Manager']), paymentController.createOrder);

// @route   POST /api/payment/verify
// @desc    Verify payment signature
// @access  Private (Customer)
router.post('/verify', auth, authorize(['Customer', 'Admin', 'Manager']), paymentController.verifyPayment);

// @route   GET /api/payment/:paymentId
// @desc    Get payment details
// @access  Private (Customer)
router.get('/:paymentId', auth, authorize(['Customer', 'Admin', 'Manager']), paymentController.getPaymentDetails);

// @route   POST /api/payment/refund
// @desc    Refund a payment (Admin only)
// @access  Private (Admin)
router.post('/refund', auth, authorize(['Admin']), paymentController.refundPayment);

module.exports = router;

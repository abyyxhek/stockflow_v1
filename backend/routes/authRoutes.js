const express = require('express');
const router = express.Router();
const { register, registerCustomer, login, forgotPassword, resetPassword, updateProfile } = require('../controllers/authController');
const auth = require('../middleware/auth');

// @route   POST api/auth/register
// @desc    Register a new user (Admin/Manager)
router.post('/register', register);

// @route   POST api/auth/register-customer
// @desc    Register a new customer (public signup)
router.post('/register-customer', registerCustomer);

// @route   POST api/auth/login
// @desc    Authenticate user & get token
router.post('/login', login);

// @route   POST api/auth/forgot-password
// @desc    Request password reset
router.post('/forgot-password', forgotPassword);

// @route   POST api/auth/reset-password
// @desc    Reset password with token
router.post('/reset-password', resetPassword);

// @route   PUT api/auth/profile
// @desc    Update user profile
router.put('/profile', auth, updateProfile);

module.exports = router;
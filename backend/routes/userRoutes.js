const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');
const bcrypt = require('bcryptjs');

// Use the authorize middleware from auth.js
const { authorize } = auth;

// Create a new user (Admin only)
router.post('/', auth, authorize(['Admin']), async (req, res) => {
    try {
        const { username, password, role, email, phone } = req.body;

        // Validate role
        const validRoles = ['Admin', 'Manager', 'SalesStaff', 'PurchaseStaff'];
        if (!role || !validRoles.includes(role)) {
            return res.status(400).json({ msg: 'Invalid role. Must be Admin, Manager, SalesStaff, or PurchaseStaff' });
        }

        // Check if user exists
        let user = await User.findOne({ username });
        if (user) return res.status(400).json({ msg: 'User already exists' });

        // Generate userId based on role
        const rolePrefix = {
            'Admin': 'ADM',
            'Manager': 'MGR',
            'SalesStaff': 'SST',
            'PurchaseStaff': 'PST',
            'Customer': 'CUS'
        };
        const userId = (rolePrefix[role] || 'USR') + Date.now().toString().slice(-6);

        // Create user
        user = new User({ userId, username, password, role, email, phone });

        // Hash password
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();

        res.status(201).json({ msg: 'User created successfully', user: { id: user._id, username: user.username, role: user.role } });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error creating user');
    }
});

// Get all users (Admin, Manager, and PurchaseStaff) - must be before /:id route
router.get('/', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Get purchase staff (Admin, Manager, and PurchaseStaff)
router.get('/purchase-staff', auth, authorize(['Admin', 'Manager', 'PurchaseStaff']), async (req, res) => {
    try {
        const users = await User.find({ 
            role: 'PurchaseStaff' 
        }).select('-password');
        res.json(users);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Update user (Admin only)
router.put('/:id', auth, authorize(['Admin']), async (req, res) => {
    try {
        const { username, password, role, email, phone } = req.body;
        
        let user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ msg: 'User not found' });
        
        if (username) user.username = username;
        if (role && req.user.role === 'Admin') user.role = role;
        if (password) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt);
        }
        if (email) user.email = email;
        if (phone) user.phone = phone;
        
        await user.save();
        res.json({ msg: 'User updated successfully', user: { id: user._id, username: user.username, role: user.role } });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Delete a user account (Admin only)
router.delete('/:id', auth, authorize(['Admin']), async (req, res) => {
    try {
        // Prevent deleting oneself
        if (req.user.id === req.params.id) {
            return res.status(400).json({ msg: "You cannot delete your own account" });
        }

        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        await User.findByIdAndDelete(req.params.id);
        res.json({ msg: 'User deleted successfully' });
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'User not found' });
        }
        res.status(500).send('Server Error');
    }
});

module.exports = router;
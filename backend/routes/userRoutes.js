const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');
const bcrypt = require('bcryptjs');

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

// Create a new user (Admin only)
router.post('/', auth, authorize(['Admin']), async (req, res) => {
    try {
        const { username, password, role } = req.body;

        // Check if user exists
        let user = await User.findOne({ username });
        if (user) return res.status(400).json({ msg: 'User already exists' });

        // Generate userId
        const userId = 'USR' + Date.now().toString().slice(-6);

        // Create user
        user = new User({ userId, username, password, role });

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
router.get('/', auth, authorize(['Admin']), async (req, res) => {
    try {
        const users = await User.find().select('-password'); // Don't send passwords
        res.json(users);
    } catch (err) {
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
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User'); // Adjust path if your User model is elsewhere

// @route   POST api/users/register
// @desc    Register a new user (Storekeeper or Manager)
router.post('/register', async (req, res) => {
    const { userId, username, password, role } = req.body;
    try {
        let user = await User.findOne({ userId });
        if (user) return res.status(400).json({ msg: 'User already exists' });

        user = new User({ userId, username, password, role });

       
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();
        res.status(201).json({ msg: 'User registered successfully', user });
    } catch (err) {
        res.status(500).send('Server error: ' + err.message);
    }
});

module.exports = router;

router.delete('/:id', async (req, res) => {
    try {
        // Find by your custom userId field seen in your database
        const user = await User.findOneAndDelete({ userId: req.params.id });

        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        res.json({ msg: 'User deleted successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
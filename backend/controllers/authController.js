const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  const { username, password, email, role } = req.body;

  try {
    // 1. Check if user already exists
    let user = await User.findOne({ username });
    if (user) {
      return res.status(400).json({ msg: "User already exists" });
    }

    // 2. Check if email already exists
    let userEmail = await User.findOne({ email });
    if (userEmail) {
      return res.status(400).json({ msg: "Email already in use" });
    }

    // 3. Create new user
    user = new User({
      username,
      email,
      password,
      role: role || 'storekeeper'
    });

    // 4. Hash password before saving
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    // 5. Save user to database
    await user.save();

    // 6. Create JWT token
    const token = jwt.sign(
      { id: user._id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      msg: "User registered successfully",
      token,
      user: { id: user._id, username: user.username, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};

exports.login = async (req, res) => {
  const { username, password } = req.body;

  try {
    // 1. Check if user exists in myappdb [cite: 165]
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ msg: "User does not exist" });

    // 2. Validate password [cite: 137]
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    // 3. Identify user role (Admin/Manager/Storekeeper) [cite: 136]
    const token = jwt.sign(
      { id: user._id, username: user.username, role: user.role }, 
      process.env.JWT_SECRET, 
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: { id: user.userId, username: user.username, role: user.role }
    });
  } catch (err) {
    res.status(500).send("Server error");
  }
};
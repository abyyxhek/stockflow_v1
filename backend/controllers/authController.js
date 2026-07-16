const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

// Validate JWT_SECRET is configured
if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required but not set');
}

// Generate a unique user ID
const generateUserId = (role) => {
  const prefix = role === 'Admin' ? 'ADM' : role === 'Manager' ? 'MGR' : role === 'Customer' ? 'CUS' : role === 'SalesStaff' ? 'SST' : role === 'PurchaseStaff' ? 'PST' : 'USR';
  const timestamp = Date.now().toString().slice(-4);
  return `${prefix}${timestamp}`;
};

// Create nodemailer transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER || 'your-email@gmail.com',
      pass: process.env.EMAIL_PASS || 'your-app-password'
    }
  });
};

// Validation helper functions
const validateUsername = (username) => {
  if (!username || username.length < 3 || username.length > 30) {
    return 'Username must be between 3 and 30 characters';
  }
  if (!/^[a-zA-Z0-9]+$/.test(username)) {
    return 'Username can only contain letters and numbers';
  }
  return null;
};

const validatePassword = (password) => {
  if (!password || password.length < 6) {
    return 'Password must be at least 6 characters';
  }
  return null;
};

const validateRole = (role) => {
  // Only allow creating non-privileged roles through registration
  // Admin/Manager roles should only be created via internal scripts or admin dashboard
  const validRoles = ['Admin', 'Manager', 'SalesStaff', 'PurchaseStaff'];
  if (!role || !validRoles.includes(role)) {
    return 'Invalid role. Must be Admin, Manager, SalesStaff, or PurchaseStaff';
  }
  return null;
};

const validatePhone = (phone) => {
  if (!phone || phone.trim() === '') {
    return 'Phone number is required';
  }
  // Remove non-numeric characters and check length
  const numericPhone = phone.replace(/\D/g, '');
  if (numericPhone.length < 10) {
    return 'Phone number must be at least 10 digits';
  }
  if (!/^\d+$/.test(numericPhone)) {
    return 'Phone number can only contain numeric characters';
  }
  return null;
};

// @desc    Register a new user (Admin/Manager use case)
exports.register = async (req, res) => {
    const { username, password, role } = req.body;
    try {
        // Validate username
        const usernameError = validateUsername(username);
        if (usernameError) {
            return res.status(400).json({ msg: usernameError });
        }

        // Validate password
        const passwordError = validatePassword(password);
        if (passwordError) {
            return res.status(400).json({ msg: passwordError });
        }

        // SECURITY: Restrict roles that can be registered via this endpoint
        // Only allow staff roles - Admin/Manager must be created via admin dashboard or scripts
        const allowedStaffRoles = ['SalesStaff', 'PurchaseStaff'];
        if (!role || !allowedStaffRoles.includes(role)) {
            return res.status(400).json({ 
                msg: `Invalid role. Only staff roles can be registered: ${allowedStaffRoles.join(', ')}. Contact admin for Manager/Admin access.` 
            });
        }

        // Check if user exists
        let user = await User.findOne({ username });
        if (user) return res.status(400).json({ msg: 'User already exists' });

        // Generate userId
        const userId = generateUserId(role);

        // Create user
        user = new User({ userId, username, password, role });
        
        // Hash password before saving
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        
        await user.save();
        
        res.status(201).json({ msg: 'User registered successfully', user: { userId, username, role } });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error during registration');
    }
};

// @desc    Register a new customer (public signup)
exports.registerCustomer = async (req, res) => {
    const { username, password, phone } = req.body;
    const role = 'Customer';
    
    try {
        // Validate username
        const usernameError = validateUsername(username);
        if (usernameError) {
            return res.status(400).json({ msg: usernameError });
        }

        // Validate password
        const passwordError = validatePassword(password);
        if (passwordError) {
            return res.status(400).json({ msg: passwordError });
        }

        // Validate phone
        const phoneError = validatePhone(phone);
        if (phoneError) {
            return res.status(400).json({ msg: phoneError });
        }

        // Check if username already exists
        let existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ msg: 'Username already exists. Please choose a different username.' });
        }

        // Phone is required for customers
        if (!phone || phone.trim() === '') {
            return res.status(400).json({ msg: 'Phone number is required for customer registration.' });
        }

        // Check if phone number already exists (only if phone is provided)
        existingUser = await User.findOne({ phone: phone });
        if (existingUser) {
            return res.status(400).json({ msg: 'Phone number already registered. Please use a different phone number.' });
        }

        // Validate phone number format (basic validation - at least 10 digits)
        const phoneRegex = /^\d{10,}$/;
        if (!phoneRegex.test(phone.replace(/\D/g, ''))) {
            return res.status(400).json({ msg: 'Please enter a valid phone number (at least 10 digits)' });
        }

        // Generate userId
        const userId = generateUserId(role);

        // Create user
        const user = new User({ userId, username, password, phone, role });
        
        // Hash password before saving
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        
        await user.save();
        
        res.status(201).json({ 
            msg: 'Customer account created successfully!', 
            user: { userId, username, phone: phone.slice(0, 3) + '****' + phone.slice(-4), role } 
        });
    } catch (err) {
        console.error('Customer registration error:', err.message);
        if (err.code === 11000) {
            return res.status(400).json({ msg: 'Username or phone number already exists.' });
        }
        res.status(500).send('Server Error during customer registration');
    }
};

// @desc    Authenticate user & get token
exports.login = async (req, res) => {
    const { username, password } = req.body;

    try {
        // Find user by username
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        // Compare plain text password from login with Hash in DB
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        // Generate JWT Token with user role for frontend access control
        const payload = { user: { id: user.id, role: user.role, username: user.username } };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1h' },
            (err, token) => {
                if (err) throw err;
                res.json({ 
                    token, 
                    user: { 
                        username: user.username, 
                        role: user.role,
                        _id: user.id,
                        id: user.id,
                        email: user.email
                    } 
                });
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error during login');
    }
};

// @desc    Request password reset
exports.forgotPassword = async (req, res) => {
    const { username } = req.body;

    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        // Generate reset token
        const resetToken = crypto.randomBytes(32).toString('hex');
        const resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
        const resetPasswordExpires = Date.now() + 3600000; // 1 hour

        user.resetPasswordToken = resetPasswordToken;
        user.resetPasswordExpires = new Date(resetPasswordExpires);
        await user.save();

        const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password/${resetToken}`;
        const emailUser = process.env.EMAIL_USER;
        const emailPass = process.env.EMAIL_PASS;

        // Check if email is properly configured (not using placeholder values)
        if (!emailUser || !emailPass || 
            emailUser === 'your-email@gmail.com' || 
            emailPass === 'your-app-password' ||
            emailPass === '') {
            // In production, require email configuration
            if (process.env.NODE_ENV === 'production') {
              return res.status(500).json({ 
                msg: 'Email service not configured. Please contact administrator.' 
              });
            }
            // Development fallback - log to console only
            console.log('===========================================');
            console.log('PASSWORD RESET LINK (Development Only):');
            console.log(resetUrl);
            console.log('===========================================');
            return res.json({ 
              msg: 'Password reset link generated (email service not configured in development)'
            });
        }

        // Send email with reset link
        try {
            const transporter = createTransporter();
            
            const mailOptions = {
                from: process.env.EMAIL_USER || 'stockflow.noreply@gmail.com',
                to: user.username,
                subject: 'Password Reset Request - StockFlow',
                html: `
                    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px 10px 0 0;">
                            <h1 style="color: white; margin: 0;">StockFlow</h1>
                            <p style="color: #f0f0f0; margin-top: 10px;">Enterprise Inventory Management</p>
                        </div>
                        <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
                            <h2 style="color: #333;">Password Reset Request</h2>
                            <p style="color: #666; line-height: 1.6;">
                                You requested a password reset for your StockFlow account. 
                                Click the button below to reset your password:
                            </p>
                            <a href="${resetUrl}" style="display: inline-block; background: #667eea; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; font-weight: bold;">
                                Reset Password
                            </a>
                            <p style="color: #666; line-height: 1.6;">
                                Or copy and paste this link in your browser:<br>
                                <span style="color: #667eea; word-break: break-all;">${resetUrl}</span>
                            </p>
                            <p style="color: #999; font-size: 12px; margin-top: 30px;">
                                This link will expire in 1 hour. If you didn't request this, please ignore this email.
                            </p>
                        </div>
                    </div>
                `
            };

            await transporter.sendMail(mailOptions);
            console.log('Password reset email sent to:', user.username);
            res.json({ msg: 'Password reset email sent successfully' });
        } catch (emailError) {
            console.error('Email error:', emailError.message);
            // In production, don't expose reset link
            if (process.env.NODE_ENV === 'production') {
              return res.status(500).json({ 
                msg: 'Failed to send password reset email. Please try again later.' 
              });
            }
            // Development fallback
            console.log('===========================================');
            console.log('PASSWORD RESET LINK (Email Failed - Development):');
            console.log(resetUrl);
            console.log('===========================================');
            return res.json({ 
                msg: 'Email failed to send (check server console for link in development)'
            });
        }
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error during password reset request');
    }
};

// @desc    Reset password
exports.resetPassword = async (req, res) => {
    const { token, password } = req.body;

    try {
        const resetPasswordToken = crypto.createHash('sha256').update(token).digest('hex');

        const user = await User.findOne({
            resetPasswordToken,
            resetPasswordExpires: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({ msg: 'Invalid or expired reset token' });
        }

        // Hash new password
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        user.resetPasswordToken = null;
        user.resetPasswordExpires = null;
        await user.save();

        res.json({ msg: 'Password reset successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error during password reset');
    }
};

// @desc    Update user profile
exports.updateProfile = async (req, res) => {
    const { username, phone, address } = req.body;
    
    try {
        // Get user ID from JWT token
        const userId = req.user.id;
        
        // Build update object
        const updateFields = {};
        if (username) updateFields.username = username;
        if (phone) updateFields.phone = phone;
        if (address) updateFields.address = address;
        
        // Update user
        const user = await User.findByIdAndUpdate(
            userId,
            { $set: updateFields },
            { new: true, runValidators: true }
        ).select('-password');
        
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        
        res.json({ msg: 'Profile updated successfully', user });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error during profile update');
    }
};

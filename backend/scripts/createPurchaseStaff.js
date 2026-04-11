const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
require('dotenv').config();

const createPurchaseStaff = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/stock_management');
    console.log('Connected to MongoDB...');

    const username = 'purchasestaff';
    const password = 'purchase123';
    const role = 'PurchaseStaff';

    // Check if user already exists
    let user = await User.findOne({ username });
    if (user) {
      console.log('PurchaseStaff user already exists. Updating password...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      user.password = hashedPassword;
      await user.save();
      console.log('Password updated successfully!');
    } else {
      // Generate userId
      const prefix = 'PST';
      const timestamp = Date.now().toString().slice(-4);
      const userId = `${prefix}${timestamp}`;

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      // Create new user
      user = new User({
        userId,
        username,
        password: hashedPassword,
        role,
        email: 'purchase@stockflow.com'
      });

      await user.save();
      console.log('PurchaseStaff user created successfully!');
    }

    console.log('\n=== PurchaseStaff Login Credentials ===');
    console.log('Username:', username);
    console.log('Password:', password);
    console.log('Role:', role);
    console.log('=======================================\n');

    process.exit(0);
  } catch (err) {
    console.error('Error creating PurchaseStaff:', err.message);
    process.exit(1);
  }
};

createPurchaseStaff();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
require('dotenv').config();

const createPurstaff = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/stock_management');
    console.log('Connected to MongoDB...');

    const username = 'purstaff';
    const password = 'pur123';
    const role = 'PurchaseStaff';

    // Check if user already exists
    let user = await User.findOne({ username });
    if (user) {
      console.log('User already exists. Updating password...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      user.password = hashedPassword;
      user.role = role;
      await user.save();
      console.log('Password and role updated successfully!');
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
        email: 'purstaff@stockflow.com'
      });

      await user.save();
      console.log('PurchaseStaff user created successfully!');
    }

    console.log('\n=== PurchaseStaff Login Credentials ===');
    console.log('Username:', username);
    console.log('Password:', password);
    console.log('Role:', role);
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating user:', error);
    process.exit(1);
  }
};

createPurstaff();

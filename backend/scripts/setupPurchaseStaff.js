const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
require('dotenv').config();

const createPurchaseStaff = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Check if PurchaseStaff already exists
    const existingUser = await User.findOne({ username: 'purchasestaff' });
    if (existingUser) {
      console.log('PurchaseStaff user already exists');
      console.log('Username: purchasestaff');
      console.log('Password: purchase123');
      process.exit(0);
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('purchase123', salt);

    // Create PurchaseStaff user
    const purchaseStaff = new User({
      userId: 'PUR001',
      username: 'purchasestaff',
      password: hashedPassword,
      email: 'purchase@stockflow.com',
      phone: '9876543212',
      role: 'PurchaseStaff'
    });

    await purchaseStaff.save();
    console.log('PurchaseStaff user created successfully!');
    console.log('Username: purchasestaff');
    console.log('Password: purchase123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating PurchaseStaff:', error);
    process.exit(1);
  }
};

createPurchaseStaff();

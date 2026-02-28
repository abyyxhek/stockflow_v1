require('dotenv').config({ path: '.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const createCustomer = async () => {
  try {
    // 1. Connect to myappdb
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to myappdb...");

    // 2. Define Customer details
    const customerData = {
      userId: "CUS001",
      username: "customer",
      password: "customer123", // plain text password - will be hashed below
      role: "Customer"
    };

    // 3. Check if Customer already exists
    const existingUser = await User.findOne({ username: customerData.username });
    if (existingUser) {
      console.log("Customer user already exists!");
      process.exit();
    }

    // 4. Hash the password for security
    const salt = await bcrypt.genSalt(10);
    customerData.password = await bcrypt.hash(customerData.password, salt);

    // 5. Save to MongoDB
    const newCustomer = new User(customerData);
    await newCustomer.save();

    console.log("Customer user created successfully in myappdb!");
    console.log("Username: customer");
    console.log("Password: customer123");
    process.exit();
  } catch (err) {
    console.error("Error creating customer:", err);
    process.exit(1);
  }
};

createCustomer();

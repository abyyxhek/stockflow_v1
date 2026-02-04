require('dotenv').config({ path: '.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const createAdmin = async () => {
  try {
    // 1. Connect to myappdb
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to myappdb...");

    // 2. Define Admin details based on your Class Diagram attributes [cite: 58, 62]
    const adminData = {
      userId: "ADM001", // [cite: 59]
      username: "admin", // [cite: 60]
      password: "$2b$10$UjRBB0f8Y3DthXpTGvjzI.tPhO8sautFHYUhRuLJCEf8KDeLeNJtm", // [cite: 61]
      role: "Admin" // [cite: 62]
    };

    // 3. Check if Admin already exists
    const existingUser = await User.findOne({ username: adminData.username });
    if (existingUser) {
      console.log("Admin user already exists!");
      process.exit();
    }

    // 4. Hash the password for security [cite: 49]
    const salt = await bcrypt.genSalt(10);
    adminData.password = await bcrypt.hash(adminData.password, salt);

    // 5. Save to MongoDB
    const newAdmin = new User(adminData);
    await newAdmin.save();

    console.log("Admin user created successfully in myappdb!");
    process.exit();
  } catch (err) {
    console.error("Error creating admin:", err);
    process.exit(1);
  }
};

createAdmin();
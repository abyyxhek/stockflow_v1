const mongoose = require('mongoose');
require('dotenv').config();

const User = require('../models/User');

const removeStorekeeper = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/stock_management');
    console.log('Connected to MongoDB');

    // Find and count Storekeeper users
    const storekeeperCount = await User.countDocuments({ role: 'Storekeeper' });
    console.log(`Found ${storekeeperCount} Storekeeper user(s)`);

    if (storekeeperCount > 0) {
      // Delete all Storekeeper users
      const result = await User.deleteMany({ role: 'Storekeeper' });
      console.log(`Successfully removed ${result.deletedCount} Storekeeper user(s)`);
    } else {
      console.log('No Storekeeper users found in the database');
    }

    // List remaining users
    const users = await User.find({}, 'username role');
    console.log('\nRemaining users:');
    users.forEach(u => console.log(`  - ${u.username}: ${u.role}`));

    console.log('\nDone!');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

removeStorekeeper();

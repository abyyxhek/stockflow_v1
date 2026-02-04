const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Connects specifically to myappdb as defined in .env
    await mongoose.connect(process.env.MONGO_URI);
    console.log(" MongoDB Connected to database");
  } catch (err) {
    console.error(" Connection failed:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
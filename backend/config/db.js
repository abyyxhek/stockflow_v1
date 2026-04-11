const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    console.log('Using existing database connection');
    return;
  }

  try {
    const db = await mongoose.connect(process.env.MONGO_URI);
    isConnected = db.connections[0].readyState;
    console.log("MongoDB Connected to database");
  } catch (err) {
    console.error("Connection failed:", err.message);
    // In serverless, we might not want to exit the process, 
    // but throwing the error will let the function fail properly.
    throw err;
  }
};

module.exports = connectDB;
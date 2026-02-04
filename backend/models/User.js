const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true }, 
  username: { type: String, required: true }, 
  password: { type: String, required: true }, 
  role: { 
    type: String, 
    enum: ['Admin', 'Manager', 'Storekeeper'],
    required: true 
  }
});

module.exports = mongoose.model('User', UserSchema);
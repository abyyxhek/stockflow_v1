const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  email: { type: String, default: null, sparse: true },
  phone: { type: String, default: null, sparse: true },
  address: {
    street: { type: String, default: '' },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
    zipCode: { type: String, default: '' },
    country: { type: String, default: 'India' }
  },
  role: { 
    type: String, 
    enum: ['Admin', 'Manager', 'SalesStaff', 'PurchaseStaff', 'Customer'],
    required: true 
  },
  resetPasswordToken: { type: String, default: null },
  resetPasswordExpires: { type: Date, default: null }
}, { strict: false });

// Indexes for performance
UserSchema.index({ username: 1 });
UserSchema.index({ role: 1 });
UserSchema.index({ email: 1 });

module.exports = mongoose.model('User', UserSchema);
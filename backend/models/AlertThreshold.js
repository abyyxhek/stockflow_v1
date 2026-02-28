const mongoose = require('mongoose');

const AlertThresholdSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }, // null = global threshold
  threshold: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
  notifyEmail: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Update timestamp on save
AlertThresholdSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Virtual for global threshold check
AlertThresholdSchema.statics.isGlobalThreshold = function(productId) {
  return this.findOne({ productId: null, isActive: true });
};

module.exports = mongoose.model('AlertThreshold', AlertThresholdSchema);

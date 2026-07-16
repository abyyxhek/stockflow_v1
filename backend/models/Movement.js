const mongoose = require('mongoose');

const MovementSchema = new mongoose.Schema({
  type: { type: String, enum: ['In', 'Out'], required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true },
  recordedBy: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

// Indexes for performance
MovementSchema.index({ productId: 1 });
MovementSchema.index({ type: 1 });
MovementSchema.index({ date: -1 });
MovementSchema.index({ recordedBy: 1 });

module.exports = mongoose.model('Movement', MovementSchema);

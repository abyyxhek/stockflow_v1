const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  categoryId: { type: String, unique: true },
  name: { type: String, required: true },
  description: { type: String },
  parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  color: { type: String, default: '#4f46e5' },
  icon: { type: String },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

// Indexes for performance
CategorySchema.index({ name: 1 });
CategorySchema.index({ categoryId: 1 });
CategorySchema.index({ parentId: 1 });
CategorySchema.index({ isActive: 1 });

module.exports = mongoose.model('Category', CategorySchema);

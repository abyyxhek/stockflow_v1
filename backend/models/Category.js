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

module.exports = mongoose.model('Category', CategorySchema);

const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  productId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  costPrice: { type: Number, default: 0 },
  quantity: { type: Number, required: true },
  minStockLevel: { type: Number, default: 10 },
  category: { type: String, default: 'Other' },
  supplierId: { type: String, required: true },
  image: { type: String, default: '' },
  expireDate: { type: Date, default: null },
  isFoodProduct: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

// Indexes for performance
ProductSchema.index({ productId: 1 });
ProductSchema.index({ name: 1 });
ProductSchema.index({ category: 1 });
ProductSchema.index({ supplierId: 1 });
ProductSchema.index({ quantity: 1 });
ProductSchema.index({ expireDate: 1 });
ProductSchema.index({ isFoodProduct: 1 });

module.exports = mongoose.model('Product', ProductSchema);

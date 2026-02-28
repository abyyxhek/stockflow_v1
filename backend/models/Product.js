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

module.exports = mongoose.model('Product', ProductSchema);

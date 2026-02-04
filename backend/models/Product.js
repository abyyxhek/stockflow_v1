const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  productId: { type: String, required: true, unique: true }, // [cite: 97]
  name: { type: String, required: true }, // [cite: 98]
  price: { type: Number, required: true }, // [cite: 99]
  quantity: { type: Number, required: true }, // [cite: 100]
  supplierId: { type: String, required: true } // [cite: 122]
});

module.exports = mongoose.model('Product', ProductSchema);
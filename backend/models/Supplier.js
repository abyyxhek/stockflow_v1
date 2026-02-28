const mongoose = require('mongoose');

const SupplierSchema = new mongoose.Schema({
    supplierId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    contactPerson: { type: String },
    phone: { type: String },
    email: { type: String },
    address: { type: String },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Supplier', SupplierSchema);
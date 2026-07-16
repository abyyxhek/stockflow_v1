const mongoose = require('mongoose');

const SupplierSchema = new mongoose.Schema({
    supplierId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    contactPerson: { type: String },
    phone: { type: String },
    email: { type: String },
    address: { type: String },
    gstNumber: { type: String },
    paymentTerms: { type: String, default: 'Net 30' },
    createdAt: { type: Date, default: Date.now }
});

// Indexes for performance
SupplierSchema.index({ name: 1 });
SupplierSchema.index({ supplierId: 1 });

module.exports = mongoose.model('Supplier', SupplierSchema);
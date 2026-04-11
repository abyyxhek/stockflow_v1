const mongoose = require('mongoose');

const PurchaseOrderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true },
  supplierId: { type: mongoose.Schema.Types.ObjectId, ref: 'Supplier', required: true },
  supplierName: { type: String, required: true },
  status: {
    type: String,
    enum: ['Draft', 'Sent', 'Acknowledged', 'Partially Received', 'Fully Received', 'Cancelled'],
    default: 'Draft'
  },
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    productName: { type: String, required: true },
    quantity: { type: Number, required: true },
    unitPrice: { type: Number, required: true },
    total: { type: Number, required: true },
    receivedQuantity: { type: Number, default: 0 }
  }],
  subtotal: { type: Number, required: true },
  taxAmount: { type: Number, default: 0 },
  totalAmount: { type: Number, required: true },
  notes: { type: String, default: '' },
  expectedDeliveryDate: { type: Date },
  createdBy: { type: String, required: true },
  createdDate: { type: Date, default: Date.now },
  sentDate: { type: Date },
  receivedDate: { type: Date },
  // Payment tracking
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Partial', 'Paid'],
    default: 'Pending'
  },
  payments: [{
    amount: { type: Number, required: true },
    paymentDate: { type: Date, default: Date.now },
    paymentMethod: { type: String, enum: ['Cash', 'Bank Transfer', 'Check', 'UPI', 'Card'] },
    referenceNumber: { type: String },
    notes: { type: String }
  }],
  paidAmount: { type: Number, default: 0 },
  balanceAmount: { type: Number, default: 0 },
  // Delivery tracking
  deliveryTracking: {
    trackingNumber: { type: String },
    carrier: { type: String },
    estimatedDelivery: { type: Date },
    actualDelivery: { type: Date }
  }
});

module.exports = mongoose.model('PurchaseOrder', PurchaseOrderSchema);

const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  customerName: { type: String, required: true },
  customerEmail: { type: String },
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    productName: { type: String, required: true },
    productPrice: { type: Number, required: true },
    quantity: { type: Number, required: true },
    subtotal: { type: Number, required: true }
  }],
  totalAmount: { type: Number, required: true },
  deliveryAddress: {
    name: { type: String },
    street: { type: String },
    city: { type: String },
    state: { type: String },
    zipCode: { type: String },
    phone: { type: String }
  },
  status: { 
    type: String, 
    enum: ['Processing', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'],
    default: 'Processing'
  },
  paymentMethod: { type: String, default: 'Cash on Delivery' },
  paymentStatus: { 
    type: String, 
    enum: ['Pending', 'Paid', 'Failed', 'Refunded'],
    default: 'Pending' 
  },
  razorpayOrderId: { type: String },
  razorpayPaymentId: { type: String },
  orderDate: { type: Date, default: Date.now },
  estimatedDelivery: { type: Date },
  confirmedDate: { type: Date },
  shippedDate: { type: Date },
  deliveredDate: { type: Date },
  trackingNumber: { type: String },
  carrier: { type: String },
  returnStatus: {
    type: String,
    enum: ['None', 'Return Requested', 'Return Approved', 'Return Rejected', 'Return Completed'],
    default: 'None'
  },
  returnReason: { type: String, default: '' },
  returnDate: { type: Date },
  returnedItems: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    productName: { type: String },
    quantity: { type: Number }
  }],
  timeline: [{
    status: { type: String },
    date: { type: Date },
    completed: { type: Boolean, default: false }
  }]
});

// Indexes for performance
OrderSchema.index({ orderId: 1 });
OrderSchema.index({ customerId: 1 });
OrderSchema.index({ status: 1 });
OrderSchema.index({ orderDate: -1 });
OrderSchema.index({ paymentStatus: 1 });

module.exports = mongoose.model('Order', OrderSchema);

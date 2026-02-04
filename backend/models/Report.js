const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  reportId: { type: String, required: true, unique: true }, // [cite: 85]
  type: { type: String, default: "Inventory Summary" },
  generatedBy: { type: String, required: true }, // Admin or Manager
  data: {
    totalProducts: Number,
    totalStockValue: Number,
    lowStockItems: Array
  },
  generatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', ReportSchema);
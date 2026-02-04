const Product = require('../models/Product');
const Report = require('../models/Report'); // Import the new model

exports.generateReport = async (req, res) => {
  try {
    // 1. Fetch products from myappdb
    const products = await Product.find();
    
    if (!products || products.length === 0) {
      return res.status(404).json({ msg: 'No products found to generate report' });
    }

    // 2. Calculate statistics (Business Logic)
    const totalProducts = products.length;
    const totalValue = products.reduce((sum, p) => {
      const qty = Number(p.quantity) || 0;
      const price = Number(p.price) || 0;
      return sum + (qty * price);
    }, 0);
    const lowStockItems = products.filter(p => p.quantity < 10); // Identify items needing attention

    // 3. Create and Save the Report Document
    const newReport = new Report({
      reportId: `RPT-${Date.now()}`,
      generatedBy: req.user.username, // Uses name from x-auth-token
      data: {
        totalProducts,
        totalStockValue: totalValue,
        lowStockItems
      }
    });

    await newReport.save(); // Persist data to myappdb

    res.status(201).json({
      msg: 'Stock report generated and saved successfully',
      report: newReport
    });
  } catch (err) {
    console.error('Report Error:', err);
    res.status(500).json({ msg: 'Server error while generating report' });
  }
};
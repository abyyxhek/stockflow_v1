const Supplier = require('../models/Supplier');

// @desc    Add a new supplier
// @route   POST /api/suppliers/add
exports.addSupplier = async (req, res) => {
  try {
    const { supplierId, name, contactPerson, phone, email } = req.body;

    let supplier = await Supplier.findOne({ supplierId });
    if (supplier) return res.status(400).json({ msg: 'Supplier ID already exists' });

    supplier = new Supplier({ supplierId, name, contactPerson, phone, email });
    await supplier.save();

    res.status(201).json({ msg: 'Supplier added successfully', supplier });
  } catch (err) {
    res.status(500).json({ msg: 'Server error adding supplier' });
  }
};

// @desc    Get all suppliers
// @route   GET /api/suppliers
exports.getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.json(suppliers);
  } catch (err) {
    res.status(500).json({ msg: 'Server error fetching suppliers' });
  }
};
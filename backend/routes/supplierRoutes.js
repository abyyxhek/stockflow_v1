const express = require('express');
const router = express.Router();
const Supplier = require('../models/Supplier');
const auth = require('../middleware/auth');

// Middleware wrapper for authorize
const authorize = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ msg: 'User not authenticated' });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ msg: 'Access denied' });
    }
    next();
  };
};

// @route   POST api/suppliers
// @desc    Add a new supplier (Admin and Manager Activity)
router.post('/', auth, authorize(['Admin', 'Manager']), async (req, res) => {
  try {
    const { name, contactPerson, phone, email, address } = req.body;

    // Generate supplierId
    const supplierId = 'SUP' + Date.now().toString().slice(-6);

    // Check if supplier exists (by email, if provided)
    if (email) {
      let supplier = await Supplier.findOne({ email });
      if (supplier) return res.status(400).json({ msg: 'Supplier with this email already exists' });
    }

    const supplier = new Supplier({ supplierId, name, contactPerson, phone, email, address });
    await supplier.save();

    res.json({ msg: 'Supplier added successfully', supplier });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/suppliers
// @desc    Get all suppliers (Admin and Manager Activity)
router.get('/', auth, authorize(['Admin', 'Manager']), async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.json(suppliers);
  } catch (err) {
    res.status(500).json({ msg: "Server Error fetching suppliers" });
  }
});

// @route   PUT api/suppliers/:id
// @desc    Update a supplier
router.put('/:id', auth, authorize(['Admin']), async (req, res) => {
  try {
    const { name, contactPerson, phone, email, address } = req.body;

    // Find supplier
    let supplier = await Supplier.findById(req.params.id);
    if (!supplier) return res.status(404).json({ msg: 'Supplier not found' });

    // Update fields
    if (name) supplier.name = name;
    if (contactPerson) supplier.contactPerson = contactPerson;
    if (phone) supplier.phone = phone;
    if (email) supplier.email = email;
    if (address) supplier.address = address;

    await supplier.save();
    res.json({ msg: 'Supplier updated successfully', supplier });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'Supplier not found' });
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/suppliers/:id
// @desc    Delete a supplier by MongoDB _id
router.delete('/:id', auth, authorize(['Admin']), async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndDelete(req.params.id);

    if (!supplier) {
      return res.status(404).json({ msg: 'Supplier not found' });
    }

    res.json({ msg: 'Supplier removed successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;

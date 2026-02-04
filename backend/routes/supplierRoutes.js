const express = require('express');
const router = express.Router();
const Supplier = require('../models/Supplier');
const auth = require('../middleware/auth');

// @route   POST api/suppliers/add
// @desc    Add a new supplier (Admin Activity)
router.post('/add', auth, async (req, res) => {
  try {
    const { supplierId, name, contactPerson, phone, email } = req.body;

    let supplier = await Supplier.findOne({ supplierId });
    if (supplier) return res.status(400).json({ msg: 'Supplier already exists' });

    supplier = new Supplier({ supplierId, name, contactPerson, phone, email });
    await supplier.save();

    res.json({ msg: 'Supplier added to myappdb', supplier });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});
// @route   DELETE api/suppliers/:id
// @desc    Delete a supplier by their supplierId (e.g., SUP001)
router.delete('/:id', async (req, res) => {
    try {
        // Find and delete by the custom supplierId field
        const supplier = await Supplier.findOneAndDelete({ supplierId: req.params.id });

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
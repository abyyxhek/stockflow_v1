const Supplier = require('../models/Supplier');

exports.getSuppliers = async (req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.json(suppliers);
    } catch (err) {
        res.status(500).json({ msg: "Server Error fetching suppliers" });
    }
};

exports.addSupplier = async (req, res) => {
    try {
        const newSupplier = new Supplier(req.body);
        await newSupplier.save();
        res.status(201).json({ msg: "Supplier added successfully", supplier: newSupplier });
    } catch (err) {
        res.status(400).json({ msg: "Error adding supplier. Check for duplicate ID." });
    }
};
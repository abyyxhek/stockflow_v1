const Product = require('../models/Product');
const User = require('../models/User');
const Movement = require('../models/Movement');
const alertController = require('./alertController');
const mongoose = require('mongoose');

// Helper function to create automatic stock movement
const createStockMovement = async (productId, productName, type, quantity, recordedBy) => {
  try {
    const movement = new Movement({
      productId,
      type,
      quantity,
      recordedBy,
      date: new Date()
    });
    const saved = await movement.save();
    return saved;
  } catch (err) {
    console.error('Error creating stock movement:', err.message);
    return null;
  }
};

// @desc    Add new product (Admin Use Case)
exports.addProduct = async (req, res) => {
  try {
    const { productId, name, price, costPrice, quantity, minStockLevel, supplierId, category, image, expireDate, isFoodProduct } = req.body;
    
    let product = await Product.findOne({ productId });
    if (product) return res.status(400).json({ msg: 'Product ID already exists' });

    product = new Product({ 
      productId, 
      name, 
      price, 
      costPrice, 
      quantity, 
      minStockLevel: minStockLevel || 10,
      supplierId,
      category,
      image: image || '',
      expireDate: expireDate || null,
      isFoodProduct: isFoodProduct || false,
      createdAt: new Date() 
    });
    await product.save();
    
    // Create automatic stock movement for new product (Stock In)
    if (quantity > 0) {
      await createStockMovement(
        product._id,
        name,
        'In',
        quantity,
        req.user?.username || 'System'
      );
    }

    // Check for expiring products and create notifications
    if (isFoodProduct && expireDate) {
      const managers = await User.find({ role: { $in: ['Admin', 'Manager'] } });
      for (const manager of managers) {
        await alertController.checkAndNotifyExpiring(manager._id);
      }
    }
    
    res.status(201).json({ msg: 'Product added successfully', product });
  } catch (err) {
    res.status(500).json({ msg: 'Server error adding product' });
  }
};

// @desc    Get all products (For Dashboard & Inventory view)
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ msg: 'Server error fetching products' });
  }
};

// @desc    Update Stock levels (Storekeeper Use Case)
// This version allows updating by MongoDB _id for easier frontend integration
exports.updateStock = async (req, res) => {
  const { id, type, amount, reference } = req.body;
  const quantity = parseInt(amount) || 1;

  if (!id) {
    return res.status(400).json({ msg: 'Product ID is required' });
  }

  if (!type || !['in', 'out'].includes(type)) {
    return res.status(400).json({ msg: 'Type must be "in" or "out"' });
  }

  if (quantity <= 0) {
    return res.status(400).json({ msg: 'Quantity must be greater than 0' });
  }

  try {
    let product;
    if (mongoose.Types.ObjectId.isValid(id)) {
      product = await Product.findById(id);
    } else {
      product = await Product.findOne({ productId: id });
    }

    if (!product) return res.status(404).json({ msg: 'Product not found' });

    if (type === 'in') {
      product.quantity += quantity;
      await product.save();

      await createStockMovement(
        product._id,
        product.name,
        'In',
        quantity,
        req.user?.username || 'System'
      );

    } else if (type === 'out') {
      if (product.quantity < quantity) return res.status(400).json({ msg: 'Insufficient stock' });
      product.quantity -= quantity;
      await product.save();

      await createStockMovement(
        product._id,
        product.name,
        'Out',
        quantity,
        req.user?.username || 'System'
      );
    }

    // Check for low stock and create notifications
    const managers = await User.find({ role: { $in: ['Admin', 'Manager'] } });
    for (const manager of managers) {
      await alertController.checkAndNotifyLowStock(manager._id, product._id, product.quantity);
    }

    res.json({ msg: 'Stock updated', newQuantity: product.quantity });
  } catch (err) {
    res.status(500).json({ msg: 'Server error updating stock' });
  }
};

// @desc    Update product details
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    if (!product) return res.status(404).json({ msg: 'Product not found' });

    // Check for expiring products and create notifications
    if (product.isFoodProduct && product.expireDate) {
      const managers = await User.find({ role: { $in: ['Admin', 'Manager'] } });
      for (const manager of managers) {
        await alertController.checkAndNotifyExpiring(manager._id);
      }
    }

    res.json({ msg: 'Product updated successfully', product });
  } catch (err) {
    res.status(500).json({ msg: 'Server error updating product' });
  }
};

// @desc    Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ msg: 'Product not found' });
    res.json({ msg: 'Product removed successfully' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error deleting product' });
  }
};

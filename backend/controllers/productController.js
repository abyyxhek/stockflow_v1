const Product = require('../models/Product');

// @desc    Add new product
// @route   POST /api/products/add
exports.addProduct = async (req, res) => {
  try {
    const { productId, name, price, quantity, supplierId } = req.body;
    
    // Check if product already exists in myappdb
    let product = await Product.findOne({ productId });
    if (product) return res.status(400).json({ msg: 'Product ID already exists' });

    product = new Product({ productId, name, price, quantity, supplierId });
    await product.save();
    
    res.status(201).json({ msg: 'Product added successfully', product });
  } catch (err) {
    res.status(500).json({ msg: 'Server error adding product' });
  }
};

// @desc    Get all products (For Manager/Admin view)
// @route   GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ msg: 'Server error fetching products' });
  }
};

// @desc    Update Stock levels (Storekeeper Use Case)
// @route   PUT /api/products/update-stock
exports.updateStock = async (req, res) => {
  const { productId, amount, type } = req.body; // type: 'in' or 'out'
  try {
    const product = await Product.findOne({ productId });
    if (!product) return res.status(404).json({ msg: 'Product not found' });

    if (type === 'in') product.quantity += amount;
    else if (type === 'out') {
      if (product.quantity < amount) return res.status(400).json({ msg: 'Insufficient stock' });
      product.quantity -= amount;
    }

    await product.save();
    res.json({ msg: 'Stock updated', newQuantity: product.quantity });
  } catch (err) {
    res.status(500).json({ msg: 'Server error updating stock' });
  }
};

// @desc    Update product details by ID
// @route   PUT /api/products/:id
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { productId: req.params.id },
      { $set: req.body },
      { new: true }
    );
    if (!product) return res.status(404).json({ msg: 'Product not found' });
    res.json({ msg: 'Product updated successfully', product });
  } catch (err) {
    res.status(500).json({ msg: 'Server error updating product' });
  }
};

// @desc    Delete product by ID
// @route   DELETE /api/products/:id
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ productId: req.params.id });
    if (!product) return res.status(404).json({ msg: 'Product not found' });
    res.json({ msg: 'Product removed successfully' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error deleting product' });
  }
};
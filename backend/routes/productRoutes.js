const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const auth = require('../middleware/auth'); // Middleware for token validation

// Define the routes using the controller functions
router.post('/add', auth, productController.addProduct);
router.get('/', auth, productController.getProducts);
router.put('/update-stock', auth, productController.updateStock);
router.put('/:id', auth, productController.updateProduct);
router.delete('/:id', auth, productController.deleteProduct);

// @route   DELETE api/products/:id
// @desc    Delete a product by its productId (e.g., P001)
router.delete('/:id', async (req, res) => {
    try {
        // Find by the custom productId field
        const product = await Product.findOneAndDelete({ productId: req.params.id });

        if (!product) {
            return res.status(404).json({ msg: 'Product not found' });
        }

        res.json({ msg: 'Product removed successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
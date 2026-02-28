const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const auth = require('../middleware/auth');

// All routes require authentication
router.get('/', auth, categoryController.getCategories);
router.get('/tree', auth, categoryController.getCategoryTree);
router.get('/:id', auth, categoryController.getCategory);
router.post('/', auth, categoryController.createCategory);
router.put('/:id', auth, categoryController.updateCategory);
router.delete('/:id', auth, categoryController.deleteCategory);

module.exports = router;

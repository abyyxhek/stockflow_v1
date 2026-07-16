const Category = require('../models/Category');

// Get all categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ name: 1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Get single category
exports.getCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ msg: 'Category not found' });
    res.json(category);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Create category
exports.createCategory = async (req, res) => {
  try {
    const { name, description, parentId, color, icon } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ msg: 'Category name is required' });
    }

    // Atomically generate categoryId using findOneAndUpdate to avoid race conditions
    const counter = await Category.findOneAndUpdate(
      { _id: 'categoryIdCounter' },
      { $inc: { seq: 1 } },
      { new: true, upsert: true, setDefaultsOnEmpty: true }
    );
    const categoryId = `CAT-${String(counter.seq).padStart(4, '0')}`;

    const newCategory = new Category({
      categoryId,
      name: name.trim(),
      description: description?.trim() || '',
      parentId: parentId || null,
      color: color || '#4f46e5',
      icon: icon || ''
    });

    const savedCategory = await newCategory.save();
    res.status(201).json(savedCategory);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ msg: 'Category ID already exists' });
    }
    res.status(500).json({ msg: err.message });
  }
};

// Update category
exports.updateCategory = async (req, res) => {
  try {
    const { name, description, parentId, color, icon, isActive } = req.body;
    
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name, description, parentId, color, icon, isActive },
      { new: true }
    );
    
    if (!category) return res.status(404).json({ msg: 'Category not found' });
    res.json(category);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Delete category (soft delete)
exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    
    if (!category) return res.status(404).json({ msg: 'Category not found' });
    res.json({ msg: 'Category deleted successfully' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Get category tree (hierarchical)
exports.getCategoryTree = async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ name: 1 });
    
    const buildTree = (parentId = null) => {
      return categories
        .filter(cat => String(cat.parentId) === String(parentId) || (!cat.parentId && !parentId))
        .map(cat => ({
          ...cat.toObject(),
          children: buildTree(cat._id)
        }));
    };
    
    const tree = buildTree();
    res.json(tree);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

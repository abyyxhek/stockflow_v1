const { body, validationResult } = require('express-validator');

// Common validation rules
const validateRequired = (fields) => {
  return body()
    .custom((req) => {
      for (const field of fields) {
        if (!req.body[field] || (typeof req.body[field] === 'string' && !req.body[field].trim())) {
          throw new Error(`Missing required field: ${field}`);
        }
      }
      return true;
    });
};

const validateProduct = [
  body('name').notEmpty().withMessage('Product name is required').trim(),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('quantity').isInt({ min: 0 }).withMessage('Quantity must be a non-negative integer'),
  body('category').notEmpty().withMessage('Category is required'),
  body('supplierId').notEmpty().withMessage('Supplier is required')
];

const validateCategory = [
  body('name').notEmpty().withMessage('Category name is required').trim()
];

const validateSupplier = [
  body('name').notEmpty().withMessage('Supplier name is required').trim(),
  body('email').optional().isEmail().withMessage('Invalid email format'),
  body('phone').optional().isMobilePhone().withMessage('Invalid phone number')
];

const validateAuth = [
  body('username').notEmpty().withMessage('Username is required').trim(),
  body('password').notEmpty().withMessage('Password is required')
];

const validateOrder = [
  body('customerId').notEmpty().withMessage('Customer ID is required'),
  body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
  body('totalAmount').isFloat({ min: 0 }).withMessage('Total amount must be a positive number')
];

// Wrapper to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      msg: 'Validation failed',
      errors: errors.array().map(err => err.msg)
    });
  }
  next();
};

module.exports = {
  validateProduct,
  validateCategory,
  validateSupplier,
  validateAuth,
  validateOrder,
  validateRequired,
  handleValidationErrors
};

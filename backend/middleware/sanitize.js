const express = require('express');
const mongoose = require('mongoose');

// Sanitize request body to prevent NoSQL injection
const sanitizeBody = (req, res, next) => {
  if (req.body && typeof req.body === 'object') {
    sanitizeObject(req.body);
  }
  next();
};

// Recursively sanitize object keys
const sanitizeObject = (obj) => {
  if (!obj || typeof obj !== 'object') return;

  for (const key of Object.keys(obj)) {
    // Remove MongoDB operators ($ne, $gt, $lt, $regex, etc.)
    if (key.startsWith('$')) {
      delete obj[key];
      continue;
    }

    const value = obj[key];

    // Recursively sanitize nested objects
    if (value && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date) && !(value instanceof mongoose.Types.ObjectId)) {
      sanitizeObject(value);
    }

    // Sanitize arrays
    if (Array.isArray(value)) {
      value.forEach(item => {
        if (item && typeof item === 'object' && !(item instanceof Date) && !(item instanceof mongoose.Types.ObjectId)) {
          sanitizeObject(item);
        }
      });
    }

    // Sanitize strings (basic XSS prevention)
    if (typeof value === 'string') {
      obj[key] = value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }
  }
};

module.exports = { sanitizeBody };

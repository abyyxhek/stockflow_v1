const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config();

const categoryKeywords = {
  'Electronics': ['phone', 'laptop', 'computer', 'tablet', 'tv', 'television', 'camera', 'headphone', 'speaker', 'watch', 'charger', 'cable', 'electronic', 'gadget', 'device'],
  'Clothing': ['shirt', 'pants', 'dress', 'jacket', 'coat', 'shoes', 'sandal', 'boot', 'hat', 'cap', 'scarf', 'gloves', 'socks', 'wear', 'apparel'],
  'Food & Beverages': ['food', 'drink', 'beverage', 'coffee', 'tea', 'juice', 'snack', 'chocolate', 'candy', ' biscuit', 'bread', 'milk', 'cheese', 'fruit', 'vegetable', 'meat', 'fish'],
  'Home & Garden': ['furniture', 'lamp', 'chair', 'table', 'bed', 'sofa', 'cushion', 'curtain', 'rug', 'plant', 'flower', 'garden', 'tool', 'kitchen', 'bathroom', 'decor']
};

function categorizeProduct(name) {
  const nameLower = name.toLowerCase();
  
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    for (const keyword of keywords) {
      if (nameLower.includes(keyword)) {
        return category;
      }
    }
  }
  
  return 'Other';
}

async function categorizeAllProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/stock_management');
    
    const products = await Product.find({});
    let updated = 0;
    
    for (const product of products) {
      const newCategory = categorizeProduct(product.name);
      
      if (product.category !== newCategory) {
        product.category = newCategory;
        await product.save();
        updated++;
        console.log(`Updated "${product.name}" -> ${newCategory}`);
      }
    }
    
    console.log(`\nTotal products: ${products.length}`);
    console.log(`Products updated: ${updated}`);
    console.log(`Products already had correct category: ${products.length - updated}`);
    
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

categorizeAllProducts();

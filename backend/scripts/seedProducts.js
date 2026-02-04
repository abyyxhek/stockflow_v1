require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');
  } catch (err) {
    console.error('❌ Connection failed:', err.message);
    process.exit(1);
  }
};

const seedProducts = async () => {
  try {
    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Sample products
    const sampleProducts = [
      { productId: 'PROD001', name: 'Laptop', price: 50000, quantity: 10, supplierId: 'SUP001' },
      { productId: 'PROD002', name: 'Mouse', price: 500, quantity: 100, supplierId: 'SUP002' },
      { productId: 'PROD003', name: 'Keyboard', price: 2000, quantity: 50, supplierId: 'SUP002' },
      { productId: 'PROD004', name: 'Monitor', price: 15000, quantity: 25, supplierId: 'SUP001' },
      { productId: 'PROD005', name: 'USB Cable', price: 300, quantity: 200, supplierId: 'SUP003' },
    ];

    const inserted = await Product.insertMany(sampleProducts);
    console.log(`✅ Inserted ${inserted.length} products`);
    
    // Display inserted products
    console.log('\n📦 Sample Products:');
    inserted.forEach(p => {
      console.log(`   - ${p.productId}: ${p.name} (Qty: ${p.quantity}, Price: ₹${p.price})`);
    });

  } catch (err) {
    console.error('❌ Seeding error:', err.message);
  } finally {
    mongoose.connection.close();
    console.log('\n✅ Database seeding complete');
  }
};

connectDB().then(seedProducts);

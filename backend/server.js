require('dotenv').config();
console.log('JWT_SECRET loaded:', process.env.JWT_SECRET ? '✓' : '✗');
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
// const productRoutes = require('./routes/productRoutes');

const app = express();
// Middleware
app.use(cors()); // Allows your React frontend to talk to this backend
app.use(express.json()); // Parses incoming JSON data [cite: 164]

// Error handling for JSON parsing
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON format' });
  }
  next();
});

// Connect to Database
connectDB();

// Basic route to test the server
app.get('/', (req, res) => {
  res.send("Stock Management System Backend is running...");
});
app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/reports', require('./routes/managerRoutes'));
app.use('/api/suppliers', require('./routes/supplierRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/movements', require('./routes/movementRoutes'));
app.use('/api/manager', require('./routes/managerRoutes'));
app.use('/api/alerts', require('./routes/alertRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/customers', require('./routes/customerRoutes'));
// Import Routes (We will create these next)
// app.use('/api/auth', require('./routes/authRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server started on http://localhost:${PORT}`);
});
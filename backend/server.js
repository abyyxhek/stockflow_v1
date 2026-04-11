require('dotenv').config();

const requiredEnvVars = ['MONGO_URI', 'JWT_SECRET'];
const missingVars = requiredEnvVars.filter(v => !process.env[v]);
if (missingVars.length > 0) {
  console.warn('WARNING: Missing required environment variables:', missingVars.join(', '));
  console.warn('Deployment may fail if these are not set in the Vercel Dashboard.');
}

console.log('JWT_SECRET loaded:', process.env.JWT_SECRET ? '✓' : '✗');

const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
// const productRoutes = require('./routes/productRoutes');

const app = express();

// Global rate limiter (100 requests per 15 minutes)
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { msg: 'Too many requests, please try again later' }
});
app.use(globalLimiter);

// Auth routes rate limiter ( stricter: 10 requests per 15 minutes)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { msg: 'Too many auth attempts, please try again later' }
});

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
app.use('/api/auth', authLimiter, require('./routes/authRoutes'));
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
app.use('/api/purchase-orders', require('./routes/purchaseOrderRoutes'));

app.use('/api/payment', require('./routes/paymentRoutes'));
// Import Routes (We will create these next)
// app.use('/api/auth', require('./routes/authRoutes'));

// Debug: List all registered routes
app.get('/api/debug/routes', (req, res) => {
  const routes = [];
  app._router.stack.forEach(middleware => {
    if (middleware.route) {
      routes.push(Object.keys(middleware.route.methods)[0].toUpperCase() + ' ' + middleware.route.path);
    } else if (middleware.name === 'router') {
      middleware.handle.stack.forEach(handler => {
        if (handler.route) {
          const path = handler.route.path;
          const method = Object.keys(handler.route.methods)[0].toUpperCase();
          routes.push(method + ' ' + middleware.regexp.toString().replace('\\', '').replace('(?=\\/)|$)', '').replace('(?:', '').replace('\\/api', '/api') + path);
        }
      });
    }
  });
  res.json({ routes: routes.filter(r => r.includes('/api/')) });
});

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
  });
}

module.exports = app;
require('dotenv').config();

const requiredEnvVars = ['MONGO_URI', 'JWT_SECRET'];
const missingVars = requiredEnvVars.filter(v => !process.env[v]);
if (missingVars.length > 0 && process.env.NODE_ENV !== 'production') {
  console.warn('WARNING: Missing required environment variables:', missingVars.join(', '));
  console.warn('Deployment may fail if these are not set in the Vercel Dashboard.');
}

if (process.env.NODE_ENV !== 'production') {
  console.log('JWT_SECRET loaded:', process.env.JWT_SECRET ? '✓' : '✗');
}

const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const connectDB = require('./config/db');
const { sanitizeBody } = require('./middleware/sanitize');
// const productRoutes = require('./routes/productRoutes');

const app = express();

// Global rate limiter (100 requests per 15 minutes)
// const globalLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   max: 100,
//   message: { msg: 'Too many requests, please try again later' }
// });
// app.use(globalLimiter);

// Security: Configure CORS with specific allowed origins
const allowedOrigins = process.env.NODE_ENV === 'production' 
  ? [process.env.FRONTEND_URL || 'https://stockflow.vercel.app'].filter(Boolean)
  : ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:5174'];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin) || process.env.NODE_ENV !== 'production') {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-auth-token']
}));

// Auth routes rate limiter (stricter: 10 requests per 15 minutes)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { msg: 'Too many auth attempts, please try again later' }
});

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"]
    }
  },
  crossOriginEmbedderPolicy: false
}));

// Apply auth rate limiting to auth routes
app.use('/api/auth', authLimiter, require('./routes/authRoutes'));

// Sanitize request bodies to prevent NoSQL injection
app.use(sanitizeBody);

// Remove verbose request logging in production
if (process.env.NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
  });
}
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

// Debug: List all registered routes (Removed as it was causing issues)

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
  });
}

module.exports = app;
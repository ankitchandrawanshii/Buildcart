import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { clerkMiddleware } from '@clerk/express';
import productsRouter from './routes/products.js';
import categoriesRouter from './routes/categories.js';
import suppliersRouter from './routes/suppliers.js';
import quotesRouter from './routes/quotes.js';
import ordersRouter from './routes/orders.js';
import driverRouter from './routes/driver.js';
import adminRouter from './routes/admin.js';
import estimatorRouter from './routes/estimator.js';
import authRouter from './routes/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const hasClerkKeys = Boolean(process.env.CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY);

// Middleware
app.use(cors());
app.use(express.json());

if (hasClerkKeys) {
  app.use(clerkMiddleware());
} else {
  console.warn('⚠️ Warning: CLERK_PUBLISHABLE_KEY or CLERK_SECRET_KEY missing in environment. Protected routes will return 503 until configured.');
}

// Request logger
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleTimeString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
});

// Root & Health check
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    service: 'BuildKart Construction Materials Marketplace API',
    version: '1.0.0',
    clerkConfigured: hasClerkKeys,
    health: '/api/health'
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'BuildKart Construction Materials Marketplace API',
    version: '1.0.0',
    clerkConfigured: hasClerkKeys,
    timestamp: new Date().toISOString()
  });
});

// Mount Routes
app.use('/api/products', productsRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/suppliers', suppliersRouter);
app.use('/api/quotes', quotesRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/driver', driverRouter);
app.use('/api/admin', adminRouter);
app.use('/api/estimator', estimatorRouter);
app.use('/api/auth', authRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.url}` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 BuildKart REST API Server running on port ${PORT}`);
  console.log(`   Health Check: http://localhost:${PORT}/api/health`);
  console.log(`   Clerk Auth:   ${hasClerkKeys ? 'Configured' : 'Missing Keys (Set Env Vars)'}`);
  console.log(`=======================================================`);
});

export default app;

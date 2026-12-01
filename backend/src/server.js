// ============================================================================
// Local Artisan Handicraft & Market - Express Backend API Server
// ============================================================================

import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { config, getDbStatus, memoryStore } from './config/db.js';

// Route Imports
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import artisanRoutes from './routes/artisanRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import storyRoutes from './routes/storyRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import wishlistRoutes from './routes/wishlistRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import aiRoutes from './routes/aiRoutes.js';

dotenv.config();

const app = express();
const PORT = config.port || 5000;

// Middleware
app.use(cors({
  origin: [config.clientUrl, 'http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));
app.use(express.json());
app.use(morgan('dev'));

// API Routes Mounting
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/artisans', artisanRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/stories', storyRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/ai', aiRoutes);


// Root Status & Route Directory
app.get('/api', (req, res) => {
  res.json({
    message: 'Local Artisan Handicraft & Market API is online',
    version: '1.0.0',
    documentation: '/api/health',
    endpoints: {
      auth: ['POST /api/auth/register', 'POST /api/auth/login', 'GET /api/auth/me'],
      products: ['GET /api/products', 'GET /api/products/:id', 'POST /api/products', 'PUT /api/products/:id', 'DELETE /api/products/:id'],
      artisans: ['GET /api/artisans', 'GET /api/artisans/:id', 'PUT /api/artisans/:id'],
      categories: ['GET /api/categories', 'POST /api/categories'],
      stories: ['GET /api/stories', 'GET /api/stories/:id', 'POST /api/stories', 'PUT /api/stories/:id'],
      orders: ['POST /api/orders', 'GET /api/orders', 'GET /api/orders/:id', 'PUT /api/orders/:id/status'],
      reviews: ['POST /api/reviews', 'GET /api/reviews/product/:id'],
      wishlist: ['GET /api/wishlist', 'POST /api/wishlist', 'DELETE /api/wishlist/:productId'],
      admin: ['GET /api/admin/stats', 'GET /api/admin/users', 'GET /api/admin/artisans', 'PUT /api/admin/artisans/:id/approve', 'DELETE /api/admin/products/:id']
    }
  });
});

// Health & Diagnostic Route
app.get('/api/health', (req, res) => {
  const dbInfo = getDbStatus();
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())}s`,
    database: dbInfo,
    counts: {
      users: memoryStore.users.length,
      artisans: memoryStore.artisans.length,
      categories: memoryStore.categories.length,
      products: memoryStore.products.length,
      stories: memoryStore.craft_stories.length,
      orders: memoryStore.orders.length,
      reviews: memoryStore.reviews.length,
      wishlist: memoryStore.wishlist.length
    }
  });
});

// Global 404 Handler
app.use('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API Route ${req.originalUrl} not found`
  });
});

// Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🚀 Artisan Market API Server running on port ${PORT}`);
  console.log(`📍 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`📍 Client URL:   ${config.clientUrl}`);
  console.log(`💾 Database:     ${getDbStatus().mode}`);
  console.log(`====================================================`);
});

export default app;

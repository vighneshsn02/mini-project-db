// ============================================================================
// Product Routes: /api/products
// ============================================================================

import express from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/productController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getProducts);
router.get('/:id', getProductById);

// Artisan & Admin protected routes
router.post('/', authenticate, authorize(['artisan', 'admin']), createProduct);
router.put('/:id', authenticate, authorize(['artisan', 'admin']), updateProduct);
router.delete('/:id', authenticate, authorize(['artisan', 'admin']), deleteProduct);

export default router;

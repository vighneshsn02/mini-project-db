// ============================================================================
// Review Routes: /api/reviews
// ============================================================================

import express from 'express';
import { createReview, getProductReviews } from '../controllers/reviewController.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', authenticate, createReview);
router.get('/product/:id', getProductReviews);

export default router;

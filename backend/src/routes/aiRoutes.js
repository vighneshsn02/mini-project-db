// ============================================================================
// AI & Smart Recommendation Routes
// ============================================================================

import express from 'express';
import {
  getProductRecommendations,
  getCulturalInsight,
  getCraftAdvice
} from '../controllers/aiController.js';
import { optionalAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET /api/ai/recommendations
// Optional auth allows personalization if token is provided, or works anonymously
router.get('/recommendations', optionalAuth, getProductRecommendations);

// GET /api/ai/explain/:productId
router.get('/explain/:productId', getCulturalInsight);

// POST /api/ai/craft-advisor
router.post('/craft-advisor', getCraftAdvice);

export default router;

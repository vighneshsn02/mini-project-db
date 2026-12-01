// ============================================================================
// Artisan Routes: /api/artisans
// ============================================================================

import express from 'express';
import {
  getArtisans,
  getArtisanById,
  updateArtisanProfile
} from '../controllers/artisanController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getArtisans);
router.get('/:id', getArtisanById);

// Artisan & Admin protected route
router.put('/:id', authenticate, authorize(['artisan', 'admin']), updateArtisanProfile);

export default router;

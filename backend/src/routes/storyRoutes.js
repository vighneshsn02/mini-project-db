// ============================================================================
// Craft Story Routes: /api/stories
// ============================================================================

import express from 'express';
import {
  getStories,
  getStoryById,
  createStory,
  updateStory
} from '../controllers/storyController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', getStories);
router.get('/:id', getStoryById);

router.post('/', authenticate, authorize(['artisan', 'admin']), createStory);
router.put('/:id', authenticate, authorize(['artisan', 'admin']), updateStory);

export default router;

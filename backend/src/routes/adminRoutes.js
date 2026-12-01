// ============================================================================
// Admin Routes: /api/admin
// ============================================================================

import express from 'express';
import {
  getStats,
  getAdminUsers,
  getAdminArtisans,
  approveArtisan,
  rejectArtisan,
  adminDeleteProduct,
  reloadExcelData,
  exportExcelData
} from '../controllers/adminController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Enforce admin authentication across all routes
router.use(authenticate, authorize(['admin']));

router.get('/stats', getStats);
router.get('/users', getAdminUsers);
router.get('/artisans', getAdminArtisans);
router.put('/artisans/:id/approve', approveArtisan);
router.put('/artisans/:id/reject', rejectArtisan);
router.delete('/products/:id', adminDeleteProduct);
router.post('/excel/reload', reloadExcelData);
router.get('/excel/export', exportExcelData);

export default router;

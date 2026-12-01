// ============================================================================
// Admin Controller
// Platform Analytics, User Directory, Artisan KYC Approvals & Moderation
// ============================================================================

import { EXCEL_FILE_PATH, memoryStore, persistStore, reloadStoreFromExcel } from '../config/db.js';

// ----------------------------------------------------------------------------
// GET /api/admin/stats (Admin only)
// ----------------------------------------------------------------------------
export const getStats = async (req, res) => {
  try {
    const totalUsers = memoryStore.users.length;
    const totalArtisans = memoryStore.artisans.length;
    const totalProducts = memoryStore.products.length;
    const totalOrders = memoryStore.orders.length;
    const pendingArtisans = memoryStore.artisans.filter(a => a.verification_status === 'pending').length;

    const totalRevenue = memoryStore.orders.reduce((sum, o) => sum + Number(o.total_amount), 0);

    const recentOrders = memoryStore.orders.slice(0, 5);
    const recentUsers = memoryStore.users.slice(0, 5);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalArtisans,
        totalProducts,
        totalOrders,
        pendingArtisans,
        totalRevenue,
        recentOrders,
        recentUsers
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving admin statistics.' });
  }
};

// ----------------------------------------------------------------------------
// GET /api/admin/users (Admin only)
// ----------------------------------------------------------------------------
export const getAdminUsers = async (req, res) => {
  try {
    const users = memoryStore.users.map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      phone: u.phone,
      role: u.role,
      created_at: u.created_at
    }));

    res.json({
      success: true,
      total: users.length,
      users
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving user directory.' });
  }
};

// ----------------------------------------------------------------------------
// GET /api/admin/artisans (Admin only)
// ----------------------------------------------------------------------------
export const getAdminArtisans = async (req, res) => {
  try {
    const artisans = memoryStore.artisans.map(artisan => {
      const productCount = memoryStore.products.filter(p => p.artisan_id === artisan.id).length;
      return {
        ...artisan,
        product_count: productCount
      };
    });

    res.json({
      success: true,
      total: artisans.length,
      artisans
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving artisans.' });
  }
};

// ----------------------------------------------------------------------------
// PUT /api/admin/artisans/:id/approve (Admin only)
// ----------------------------------------------------------------------------
export const approveArtisan = async (req, res) => {
  try {
    const { id } = req.params;
    const artisan = memoryStore.artisans.find(a => a.id === id);

    if (!artisan) {
      return res.status(404).json({ success: false, message: 'Artisan profile not found.' });
    }

    artisan.verification_status = 'approved';
    artisan.updated_at = new Date().toISOString();
    persistStore();

    res.json({
      success: true,
      message: `Artisan ${artisan.name} has been verified & approved.`,
      artisan
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error approving artisan.' });
  }
};

// ----------------------------------------------------------------------------
// PUT /api/admin/artisans/:id/reject (Admin only)
// ----------------------------------------------------------------------------
export const rejectArtisan = async (req, res) => {
  try {
    const { id } = req.params;
    const artisan = memoryStore.artisans.find(a => a.id === id);

    if (!artisan) {
      return res.status(404).json({ success: false, message: 'Artisan profile not found.' });
    }

    artisan.verification_status = 'rejected';
    artisan.updated_at = new Date().toISOString();
    persistStore();

    res.json({
      success: true,
      message: `Artisan application for ${artisan.name} rejected.`,
      artisan
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error rejecting artisan.' });
  }
};

// ----------------------------------------------------------------------------
// DELETE /api/admin/products/:id (Admin moderation)
// ----------------------------------------------------------------------------
export const adminDeleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const index = memoryStore.products.findIndex(p => p.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const removed = memoryStore.products.splice(index, 1)[0];
    persistStore();

    res.json({
      success: true,
      message: `Product '${removed.name}' removed by administrator.`,
      product: removed
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error removing product.' });
  }
};

// ----------------------------------------------------------------------------
// POST /api/admin/excel/reload (Admin only)
// Reloads all data from artisan_market_data.xlsx into memoryStore
// ----------------------------------------------------------------------------
export const reloadExcelData = async (req, res) => {
  try {
    const ok = reloadStoreFromExcel();
    if (!ok) {
      return res.status(404).json({ success: false, message: 'Excel data file not found.' });
    }
    res.json({
      success: true,
      message: 'Reloaded data from Excel workbook successfully.',
      counts: {
        users: memoryStore.users.length,
        artisans: memoryStore.artisans.length,
        categories: memoryStore.categories.length,
        products: memoryStore.products.length,
        craft_stories: memoryStore.craft_stories.length,
        orders: memoryStore.orders.length,
        reviews: memoryStore.reviews.length,
        wishlist: memoryStore.wishlist.length
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error reloading Excel data: ' + error.message });
  }
};

// ----------------------------------------------------------------------------
// GET /api/admin/excel/export (Admin only)
// Downloads the current artisan_market_data.xlsx workbook
// ----------------------------------------------------------------------------
export const exportExcelData = async (req, res) => {
  try {
    persistStore();
    res.download(EXCEL_FILE_PATH, 'artisan_market_data.xlsx');
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error exporting Excel file: ' + error.message });
  }
};

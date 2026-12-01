// ============================================================================
// Wishlist Controller
// Saved favorite artifacts per customer account
// ============================================================================

import crypto from 'crypto';
import { memoryStore, persistStore } from '../config/db.js';

// ----------------------------------------------------------------------------
// GET /api/wishlist (Authenticated)
// ----------------------------------------------------------------------------
export const getWishlist = async (req, res) => {
  try {
    const userWishlist = memoryStore.wishlist.filter(w => w.customer_id === req.user.id);
    const productIds = userWishlist.map(w => w.product_id);

    const products = memoryStore.products
      .filter(p => productIds.includes(p.id))
      .map(product => {
        const artisan = memoryStore.artisans.find(a => a.id === product.artisan_id);
        const category = memoryStore.categories.find(c => c.id === product.category_id);
        return {
          ...product,
          artisan_name: artisan ? artisan.name : 'Master Artisan',
          artisan_location: artisan ? artisan.location : 'India',
          category_name: category ? category.name : 'Handicraft'
        };
      });

    res.json({
      success: true,
      total: products.length,
      wishlist: products
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving wishlist.' });
  }
};

// ----------------------------------------------------------------------------
// POST /api/wishlist (Authenticated)
// ----------------------------------------------------------------------------
export const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({ success: false, message: 'Product ID is required.' });
    }

    const exists = memoryStore.wishlist.some(
      w => w.customer_id === req.user.id && w.product_id === productId
    );

    if (!exists) {
      memoryStore.wishlist.push({
        id: crypto.randomUUID(),
        customer_id: req.user.id,
        product_id: productId,
        created_at: new Date().toISOString()
      });
      persistStore();
    }

    res.status(201).json({
      success: true,
      message: 'Product added to wishlist.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error adding to wishlist.' });
  }
};

// ----------------------------------------------------------------------------
// DELETE /api/wishlist/:productId (Authenticated)
// ----------------------------------------------------------------------------
export const removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params;

    const index = memoryStore.wishlist.findIndex(
      w => w.customer_id === req.user.id && w.product_id === productId
    );

    if (index !== -1) {
      memoryStore.wishlist.splice(index, 1);
      persistStore();
    }

    res.json({
      success: true,
      message: 'Product removed from wishlist.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error removing from wishlist.' });
  }
};

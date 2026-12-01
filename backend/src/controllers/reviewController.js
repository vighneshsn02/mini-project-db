// ============================================================================
// Review Controller
// Customer feedback, verified ratings (1-5 stars) and comments
// ============================================================================

import crypto from 'crypto';
import { memoryStore, persistStore } from '../config/db.js';

// ----------------------------------------------------------------------------
// POST /api/reviews (Customer only)
// ----------------------------------------------------------------------------
export const createReview = async (req, res) => {
  try {
    const { product_id, rating, comment } = req.body;

    if (!product_id || !rating) {
      return res.status(400).json({
        success: false,
        message: 'Product ID and rating (1-5) are required.'
      });
    }

    const numRating = Number(rating);
    if (numRating < 1 || numRating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be an integer between 1 and 5.'
      });
    }

    const product = memoryStore.products.find(p => p.id === product_id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    // Check if customer already reviewed this product
    const existingIndex = memoryStore.reviews.findIndex(
      r => r.customer_id === req.user.id && r.product_id === product_id
    );

    const newReview = {
      id: existingIndex !== -1 ? memoryStore.reviews[existingIndex].id : crypto.randomUUID(),
      customer_id: req.user.id,
      customer_name: req.user.name,
      product_id,
      rating: numRating,
      comment: comment ? comment.trim() : '',
      created_at: new Date().toISOString()
    };

    if (existingIndex !== -1) {
      memoryStore.reviews[existingIndex] = newReview;
    } else {
      memoryStore.reviews.unshift(newReview);
    }
    persistStore();

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully. Thank you for supporting our artisans!',
      review: newReview
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error submitting review.' });
  }
};

// ----------------------------------------------------------------------------
// GET /api/products/:id/reviews
// ----------------------------------------------------------------------------
export const getProductReviews = async (req, res) => {
  try {
    const { id } = req.params;
    const reviews = memoryStore.reviews.filter(r => r.product_id === id);

    const total = reviews.length;
    const avg = total > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / total).toFixed(1) : 5.0;

    res.json({
      success: true,
      total,
      average_rating: Number(avg),
      reviews
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving reviews.' });
  }
};

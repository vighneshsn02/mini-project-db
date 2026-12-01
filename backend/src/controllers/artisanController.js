// ============================================================================
// Artisan Controller
// Profiles, Geographic Workshop Coordinates, Craft Showcase
// ============================================================================

import crypto from 'crypto';
import { memoryStore, persistStore } from '../config/db.js';

// Helper to enrich artisan with total products, crafts, and ratings
const enrichArtisan = (artisan) => {
  const products = memoryStore.products.filter(p => p.artisan_id === artisan.id);
  const story = memoryStore.craft_stories.find(s => s.artisan_id === artisan.id);

  // Collect all reviews for this artisan's products
  const productIds = products.map(p => p.id);
  const reviews = memoryStore.reviews.filter(r => productIds.includes(r.product_id));
  const avgRating = reviews.length > 0
    ? Number((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1))
    : 4.9;

  return {
    ...artisan,
    product_count: products.length,
    average_rating: avgRating,
    review_count: reviews.length,
    has_story: Boolean(story)
  };
};

// ----------------------------------------------------------------------------
// GET /api/artisans
// ----------------------------------------------------------------------------
export const getArtisans = async (req, res) => {
  try {
    const { search, state, craftType, verifiedOnly = 'true' } = req.query;

    let list = memoryStore.artisans.map(enrichArtisan);

    if (verifiedOnly === 'true') {
      list = list.filter(a => a.verification_status === 'approved');
    }

    if (search && search.trim() !== '') {
      const q = search.toLowerCase().trim();
      list = list.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.craft_type.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q) ||
        (a.description && a.description.toLowerCase().includes(q))
      );
    }

    if (state) {
      list = list.filter(a => a.state && a.state.toLowerCase() === state.toLowerCase());
    }

    if (craftType) {
      list = list.filter(a => a.craft_type.toLowerCase().includes(craftType.toLowerCase()));
    }

    res.json({
      success: true,
      total: list.length,
      artisans: list
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving artisans.' });
  }
};

// ----------------------------------------------------------------------------
// GET /api/artisans/:id
// ----------------------------------------------------------------------------
export const getArtisanById = async (req, res) => {
  try {
    const { id } = req.params;
    const artisan = memoryStore.artisans.find(a => a.id === id);

    if (!artisan) {
      return res.status(404).json({ success: false, message: 'Artisan profile not found.' });
    }

    const enriched = enrichArtisan(artisan);
    const products = memoryStore.products.filter(p => p.artisan_id === artisan.id);
    const craftStory = memoryStore.craft_stories.find(s => s.artisan_id === artisan.id) || null;

    res.json({
      success: true,
      artisan: {
        ...enriched,
        products,
        craft_story: craftStory
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving artisan details.' });
  }
};

// ----------------------------------------------------------------------------
// PUT /api/artisans/:id (Artisan owner or Admin)
// ----------------------------------------------------------------------------
export const updateArtisanProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const index = memoryStore.artisans.findIndex(a => a.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Artisan not found.' });
    }

    const artisan = memoryStore.artisans[index];

    // Check authorization: must be the artisan themself or an admin
    if (req.user.role !== 'admin' && req.user.artisanId !== artisan.id) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized: You can only edit your own artisan profile.'
      });
    }

    const updated = {
      ...artisan,
      ...req.body,
      experience: req.body.experience !== undefined ? Number(req.body.experience) : artisan.experience,
      latitude: req.body.latitude !== undefined ? Number(req.body.latitude) : artisan.latitude,
      longitude: req.body.longitude !== undefined ? Number(req.body.longitude) : artisan.longitude,
      updated_at: new Date().toISOString()
    };

    memoryStore.artisans[index] = updated;
    persistStore();

    res.json({
      success: true,
      message: 'Artisan profile updated successfully.',
      artisan: enrichArtisan(updated)
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error updating artisan profile.' });
  }
};

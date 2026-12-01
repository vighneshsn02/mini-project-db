// ============================================================================
// Craft Heritage Stories Controller
// Preserving traditional knowledge, history, materials, and techniques
// ============================================================================

import crypto from 'crypto';
import { memoryStore, persistStore } from '../config/db.js';

// Helper to enrich craft story with artisan info
const enrichStory = (story) => {
  const artisan = memoryStore.artisans.find(a => a.id === story.artisan_id);
  return {
    ...story,
    artisan_name: artisan ? artisan.name : 'Master Artisan',
    artisan_location: artisan ? artisan.location : 'India',
    artisan_image: artisan ? artisan.profile_image : null
  };
};

// ----------------------------------------------------------------------------
// GET /api/stories
// ----------------------------------------------------------------------------
export const getStories = async (req, res) => {
  try {
    const stories = memoryStore.craft_stories.map(enrichStory);
    res.json({
      success: true,
      total: stories.length,
      stories
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving craft stories.' });
  }
};

// ----------------------------------------------------------------------------
// GET /api/stories/:id
// ----------------------------------------------------------------------------
export const getStoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const story = memoryStore.craft_stories.find(s => s.id === id);

    if (!story) {
      return res.status(404).json({ success: false, message: 'Craft heritage story not found.' });
    }

    const artisan = memoryStore.artisans.find(a => a.id === story.artisan_id);
    const artisanProducts = memoryStore.products.filter(p => p.artisan_id === story.artisan_id);

    res.json({
      success: true,
      story: {
        ...enrichStory(story),
        artisan,
        featured_products: artisanProducts
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving story details.' });
  }
};

// ----------------------------------------------------------------------------
// POST /api/stories (Artisan only)
// ----------------------------------------------------------------------------
export const createStory = async (req, res) => {
  try {
    const {
      title,
      craft_name,
      region,
      history,
      materials_used,
      traditional_techniques,
      cultural_significance,
      manufacturing_process,
      image_url
    } = req.body;

    if (!title || !craft_name || !history) {
      return res.status(400).json({
        success: false,
        message: 'Title, craft name, and history are required.'
      });
    }

    const artisanId = req.user.artisanId;
    if (!artisanId) {
      return res.status(403).json({
        success: false,
        message: 'Artisan profile required to publish craft stories.'
      });
    }

    const newStory = {
      id: crypto.randomUUID(),
      artisan_id: artisanId,
      title: title.trim(),
      craft_name: craft_name.trim(),
      region: region || 'India',
      history: history.trim(),
      materials_used: materials_used || '',
      traditional_techniques: traditional_techniques || '',
      cultural_significance: cultural_significance || '',
      manufacturing_process: manufacturing_process || '',
      image_url: image_url || 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=1000&auto=format&fit=crop&q=80',
      created_at: new Date().toISOString()
    };

    memoryStore.craft_stories.push(newStory);
    persistStore();

    res.status(201).json({
      success: true,
      message: 'Craft heritage story published successfully.',
      story: enrichStory(newStory)
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error publishing craft story.' });
  }
};

// ----------------------------------------------------------------------------
// PUT /api/stories/:id (Artisan owner or Admin)
// ----------------------------------------------------------------------------
export const updateStory = async (req, res) => {
  try {
    const { id } = req.params;
    const index = memoryStore.craft_stories.findIndex(s => s.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Craft story not found.' });
    }

    const story = memoryStore.craft_stories[index];

    if (req.user.role !== 'admin' && story.artisan_id !== req.user.artisanId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized: You can only edit your own craft story.'
      });
    }

    const updated = {
      ...story,
      ...req.body,
      updated_at: new Date().toISOString()
    };

    memoryStore.craft_stories[index] = updated;
    persistStore();

    res.json({
      success: true,
      message: 'Craft story updated successfully.',
      story: enrichStory(updated)
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error updating story.' });
  }
};

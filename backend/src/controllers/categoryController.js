// ============================================================================
// Category Controller
// Cultural handicraft classifications & taxonomy
// ============================================================================

import crypto from 'crypto';
import { memoryStore, persistStore } from '../config/db.js';

// ----------------------------------------------------------------------------
// GET /api/categories
// ----------------------------------------------------------------------------
export const getCategories = async (req, res) => {
  try {
    const categoriesWithCount = memoryStore.categories.map(cat => {
      const count = memoryStore.products.filter(p => p.category_id === cat.id).length;
      return {
        ...cat,
        product_count: count
      };
    });

    res.json({
      success: true,
      categories: categoriesWithCount
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving categories.' });
  }
};

// ----------------------------------------------------------------------------
// POST /api/categories (Admin only)
// ----------------------------------------------------------------------------
export const createCategory = async (req, res) => {
  try {
    const { name, description, image } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: 'Category name is required.' });
    }

    const newCategory = {
      id: crypto.randomUUID(),
      name: name.trim(),
      description: description || '',
      image: image || 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&auto=format&fit=crop&q=80',
      created_at: new Date().toISOString()
    };

    memoryStore.categories.push(newCategory);
    persistStore();

    res.status(201).json({
      success: true,
      message: 'Category created successfully.',
      category: newCategory
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error creating category.' });
  }
};

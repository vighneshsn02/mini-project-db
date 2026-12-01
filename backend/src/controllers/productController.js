// ============================================================================
// Product Controller
// Search, Multi-Filter, Sorting, CRUD & Rating Aggregations
// ============================================================================

import crypto from 'crypto';
import { memoryStore, persistStore } from '../config/db.js';

// Helper to attach artisan, category, and review statistics to a product
const enrichProduct = (product) => {
  const artisan = memoryStore.artisans.find(a => a.id === product.artisan_id);
  const category = memoryStore.categories.find(c => c.id === product.category_id);
  const reviews = memoryStore.reviews.filter(r => r.product_id === product.id);

  const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
  const avgRating = reviews.length > 0 ? Number((totalRating / reviews.length).toFixed(1)) : 5.0; // default 5.0 for showcase

  return {
    ...product,
    artisan_name: artisan ? artisan.name : 'Master Artisan',
    artisan_location: artisan ? artisan.location : 'India',
    artisan_image: artisan ? artisan.profile_image : null,
    category_name: category ? category.name : 'Handicraft',
    average_rating: avgRating,
    review_count: reviews.length
  };
};

// ----------------------------------------------------------------------------
// GET /api/products
// ----------------------------------------------------------------------------
export const getProducts = async (req, res) => {
  try {
    const {
      search,
      category,
      minPrice,
      maxPrice,
      rating,
      craftType,
      location,
      artisanId,
      sort = 'newest',
      page = 1,
      limit = 12
    } = req.query;

    let items = memoryStore.products.map(enrichProduct);

    // 1. Text Search Filter (name, description, material, craft_type, artisan name)
    if (search && search.trim() !== '') {
      const q = search.toLowerCase().trim();
      items = items.filter(item =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q) ||
        (item.craft_type && item.craft_type.toLowerCase().includes(q)) ||
        (item.artisan_name && item.artisan_name.toLowerCase().includes(q)) ||
        (item.artisan_location && item.artisan_location.toLowerCase().includes(q))
      );
    }

    // 2. Category Filter (by id or name)
    if (category && category !== 'all') {
      items = items.filter(item =>
        item.category_id === category ||
        item.category_name.toLowerCase() === category.toLowerCase()
      );
    }

    // 3. Price Filter
    if (minPrice) {
      items = items.filter(item => Number(item.price) >= Number(minPrice));
    }
    if (maxPrice) {
      items = items.filter(item => Number(item.price) <= Number(maxPrice));
    }

    // 4. Rating Filter
    if (rating) {
      items = items.filter(item => item.average_rating >= Number(rating));
    }

    // 5. Craft Type Filter
    if (craftType) {
      items = items.filter(item =>
        item.craft_type && item.craft_type.toLowerCase().includes(craftType.toLowerCase())
      );
    }

    // 6. Location / State Filter
    if (location) {
      items = items.filter(item =>
        item.artisan_location && item.artisan_location.toLowerCase().includes(location.toLowerCase())
      );
    }

    // 7. Artisan ID Filter
    if (artisanId) {
      items = items.filter(item => item.artisan_id === artisanId);
    }

    // 8. Sorting
    switch (sort) {
      case 'price_asc':
        items.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case 'price_desc':
        items.sort((a, b) => Number(b.price) - Number(a.price));
        break;
      case 'rating_desc':
        items.sort((a, b) => b.average_rating - a.average_rating);
        break;
      case 'name_asc':
        items.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        items.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        break;
    }

    // 9. Pagination
    const total = items.length;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const startIndex = (pageNum - 1) * limitNum;
    const paginatedItems = items.slice(startIndex, startIndex + limitNum);

    res.json({
      success: true,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum) || 1,
      products: paginatedItems
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving products.' });
  }
};

// ----------------------------------------------------------------------------
// GET /api/products/:id
// ----------------------------------------------------------------------------
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = memoryStore.products.find(p => p.id === id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const enriched = enrichProduct(product);
    const artisan = memoryStore.artisans.find(a => a.id === product.artisan_id);
    const category = memoryStore.categories.find(c => c.id === product.category_id);
    const reviews = memoryStore.reviews.filter(r => r.product_id === product.id);
    const craftStory = memoryStore.craft_stories.find(s => s.artisan_id === product.artisan_id) || null;

    // Suggest related products from the same category
    const relatedProducts = memoryStore.products
      .filter(p => p.category_id === product.category_id && p.id !== product.id)
      .slice(0, 4)
      .map(enrichProduct);

    res.json({
      success: true,
      product: {
        ...enriched,
        artisan,
        category,
        craft_story: craftStory,
        reviews,
        related_products: relatedProducts
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving product details.' });
  }
};

// ----------------------------------------------------------------------------
// POST /api/products (Artisan only)
// ----------------------------------------------------------------------------
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category_id,
      material,
      stock = 10,
      production_time = '3-5 days',
      craft_type,
      image_url
    } = req.body;

    if (!name || !price || !category_id || !material) {
      return res.status(400).json({
        success: false,
        message: 'Name, price, category, and material are required.'
      });
    }

    const artisanId = req.user.artisanId;
    if (!artisanId) {
      return res.status(403).json({
        success: false,
        message: 'Active artisan profile required to list handmade products.'
      });
    }

    const newProduct = {
      id: crypto.randomUUID(),
      artisan_id: artisanId,
      category_id,
      name: name.trim(),
      description: description || '',
      price: Number(price),
      material: material.trim(),
      stock: Number(stock) || 0,
      production_time: production_time || '3-5 days',
      craft_type: craft_type || 'Handmade Craft',
      image_url: image_url || 'https://images.unsplash.com/photo-1595079672139-cdc4b0b44714?w=800&auto=format&fit=crop&q=80',
      is_active: true,
      created_at: new Date().toISOString()
    };

    memoryStore.products.unshift(newProduct);
    persistStore();

    res.status(201).json({
      success: true,
      message: 'Product listed successfully.',
      product: enrichProduct(newProduct)
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error creating product.' });
  }
};

// ----------------------------------------------------------------------------
// PUT /api/products/:id (Artisan owner or Admin)
// ----------------------------------------------------------------------------
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const index = memoryStore.products.findIndex(p => p.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const product = memoryStore.products[index];

    // Check ownership unless admin
    if (req.user.role !== 'admin' && product.artisan_id !== req.user.artisanId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized: You can only edit your own products.'
      });
    }

    const updated = {
      ...product,
      ...req.body,
      price: req.body.price !== undefined ? Number(req.body.price) : product.price,
      stock: req.body.stock !== undefined ? Number(req.body.stock) : product.stock,
      updated_at: new Date().toISOString()
    };

    memoryStore.products[index] = updated;
    persistStore();

    res.json({
      success: true,
      message: 'Product updated successfully.',
      product: enrichProduct(updated)
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error updating product.' });
  }
};

// ----------------------------------------------------------------------------
// DELETE /api/products/:id (Artisan owner or Admin)
// ----------------------------------------------------------------------------
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const index = memoryStore.products.findIndex(p => p.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const product = memoryStore.products[index];

    // Check ownership unless admin
    if (req.user.role !== 'admin' && product.artisan_id !== req.user.artisanId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized: You can only delete your own products.'
      });
    }

    memoryStore.products.splice(index, 1);
    persistStore();

    res.json({
      success: true,
      message: 'Product removed successfully.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error deleting product.' });
  }
};

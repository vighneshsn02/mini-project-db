// ============================================================================
// AI Controller
// Smart Recommendations, Cultural Heritage Insights & Craft Advisor
// ============================================================================

import { getRecommendations, getCraftInsight } from '../services/recommendationService.js';
import { memoryStore } from '../config/db.js';

// ----------------------------------------------------------------------------
// GET /api/ai/recommendations
// ----------------------------------------------------------------------------
export const getProductRecommendations = async (req, res) => {
  try {
    const { productId, categoryId, limit = 6 } = req.query;
    // req.user might be present if auth middleware was used optionally, or check userId query
    const userId = req.user ? req.user.id : req.query.userId;

    const recommendations = await getRecommendations({
      productId,
      userId,
      categoryId,
      limit
    });

    res.json({
      success: true,
      count: recommendations.length,
      recommendations
    });
  } catch (error) {
    console.error('AI Recommendation Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate craft recommendations'
    });
  }
};

// ----------------------------------------------------------------------------
// GET /api/ai/explain/:productId
// ----------------------------------------------------------------------------
export const getCulturalInsight = async (req, res) => {
  try {
    const { productId } = req.params;
    const insight = getCraftInsight(productId);

    if (!insight) {
      return res.status(404).json({
        success: false,
        message: 'Product or cultural craft record not found.'
      });
    }

    res.json({
      success: true,
      insight
    });
  } catch (error) {
    console.error('AI Cultural Insight Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate cultural provenance insight'
    });
  }
};

// ----------------------------------------------------------------------------
// POST /api/ai/craft-advisor
// Intelligent Artisan Market Advisor (e.g. gift guide, authenticity tips)
// ----------------------------------------------------------------------------
export const getCraftAdvice = async (req, res) => {
  try {
    const { query, occasion, budget } = req.body;

    const lowercaseQ = (query || '').toLowerCase();
    let advice = '';
    let suggestedCategory = null;

    if (occasion === 'housewarming' || lowercaseQ.includes('housewarming') || lowercaseQ.includes('decor')) {
      advice = 'For housewarming ceremonies, traditional brass Bidriware vases, Bankura terracotta guardian horses, or authentic Blue Pottery wall plates bring timeless Indian warmth, auspicious heritage, and cultural elegance.';
      suggestedCategory = 'Home Decor';
    } else if (occasion === 'wedding' || lowercaseQ.includes('wedding') || lowercaseQ.includes('gift')) {
      advice = 'For weddings and auspicious milestones, pure mulberry silk Pochampally Ikat sarees or heirloom Bidriware silver-inlaid dry fruit boxes are treasured gifts of lasting value.';
      suggestedCategory = 'Textiles & Handloom';
    } else if (occasion === 'kids' || lowercaseQ.includes('toy') || lowercaseQ.includes('child')) {
      advice = 'For children, GI-tagged Channapatna wooden lathe-turned toys are 100% natural, non-toxic, and colored with organic vegetable dyes (turmeric and acacia).';
      suggestedCategory = 'Woodwork & Toys';
    } else {
      advice = 'Every craft on Local Artisan Market is handmade by registered Indian master artisans using sustainably sourced indigenous materials with authentic provenance.';
    }

    // Filter a few matching product recommendations
    let matching = memoryStore.products.filter(p => p.stock > 0);
    if (budget && Number(budget) > 0) {
      matching = matching.filter(p => p.price <= Number(budget));
    }
    const sampleProducts = matching.slice(0, 3);

    res.json({
      success: true,
      advice,
      suggestedCategory,
      recommendedProducts: sampleProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve craft advice'
    });
  }
};

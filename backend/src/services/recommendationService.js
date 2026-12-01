// ============================================================================
// Smart AI Recommendation & Cultural Craft Knowledge Service
// Content-based heuristic scoring, regional affinity & cultural provenance
// ============================================================================

import { memoryStore } from '../config/db.js';

// Enrich helper for product items
const enrichProduct = (product) => {
  const artisan = memoryStore.artisans.find(a => a.id === product.artisan_id);
  const category = memoryStore.categories.find(c => c.id === product.category_id);
  const reviews = memoryStore.reviews.filter(r => r.product_id === product.id);

  const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
  const avgRating = reviews.length > 0 ? Number((totalRating / reviews.length).toFixed(1)) : 5.0;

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

// Known GI and Cultural Heritage Master Data
const CULTURAL_KNOWLEDGE_BASE = {
  'Madhubani': {
    origin: 'Mithila Region, Bihar (dating back to Ramayana era)',
    gi_status: 'GI Tagged (Geographical Indication No. 105)',
    technique: 'Twigs, bamboo nibs, and organic fingers with natural pigments extracted from indigo, marigold, and soot.',
    sustainability: '100% handmade cotton rag paper and vegetable mineral binders with zero synthetic chemicals.',
    preservation: 'Protects centuries of matriarchal storytelling and sacred nature worship.',
    care: 'Keep framed away from direct UV sunlight and damp walls. Dust glass with soft microfiber cloth.'
  },
  'Bidriware': {
    origin: 'Bidar, Karnataka (originated during 14th century Bahmani Sultanate)',
    gi_status: 'GI Tagged (Geographical Indication No. 11)',
    technique: 'Cast zinc-copper alloy engraved by hand, inlaid with 99.9% pure silver wire, and blackened using rare soil from Bidar Fort.',
    sustainability: 'Non-corrosive heirloom metalwork built to last generations without degrade.',
    preservation: 'Sustains fewer than 150 living master engravers upholding medieval Persian-Indian metallurgy.',
    care: 'Gently rub with dry soft flannel and edible oil (mustard or coconut oil) once a year to restore deep luster.'
  },
  'Terracotta': {
    origin: 'Bankura & Bishnupur, West Bengal (ancient Indus Valley lineage)',
    gi_status: 'GI Tagged (Geographical Indication No. 377)',
    technique: 'Hand-sculpted riverbed alluvial clay, wheel-thrown parts assembled by hand, and pit-fired in wood-fueled kilns.',
    sustainability: '100% natural red clay returned harmlessly to earth when decomposed; zero plastic packaging.',
    preservation: 'Preserves traditional temple architecture motifs and rural terracotta horse folklore.',
    care: 'Dust with soft dry brush. Do not soak decorative terracotta in abrasive chemical soaps.'
  },
  'Bamboo': {
    origin: 'Western Ghats, Uttara Kannada, Karnataka & Assam',
    gi_status: 'Traditional Forest Craft Heritage',
    technique: 'Mature Bambusa vulgaris harvested sustainably, split into fine reeds, smoked against borer insects, and hand-woven.',
    sustainability: 'Carbon-negative renewable giant grass that grows up to 90cm per day with minimal water.',
    preservation: 'Provides year-round sustainable forest livelihood for indigenous tribal artisan communities.',
    care: 'Wipe with slightly damp cloth and allow to air dry completely. Avoid prolonged submersion in water.'
  },
  'Blue Pottery': {
    origin: 'Jaipur, Rajasthan (originated from Turko-Persian craft legacy)',
    gi_status: 'GI Tagged (Geographical Indication No. 71)',
    technique: 'Unique clay-free ceramic made from crushed quartz stone powder, powdered glass, Fuller’s earth, and natural gum.',
    sustainability: 'Low-temperature kiln fired with lead-free natural copper oxide and cobalt mineral glazes.',
    preservation: 'Protects Jaipur’s 19th-century royal court patronized craft from factory ceramic obsolescence.',
    care: 'Hand wash with mild liquid soap and sponge. Do not place in microwave or dishwasher due to artisanal glaze.'
  },
  'Channapatna': {
    origin: 'Channapatna, Ramanagara, Karnataka ("Gombegala Ooru" / Toy-City)',
    gi_status: 'GI Tagged (Geographical Indication No. 13)',
    technique: 'Turned on high-speed wooden lathes using sustainably harvested Wrightia tinctoria (Aale Mara) and natural vegetable lacquer.',
    sustainability: 'Non-toxic, safe for toddlers, colored with turmeric, kumkum, and acacia resin with no chemical lacquers.',
    preservation: 'Sustains India’s premier heritage toy-making village celebrated across the globe.',
    care: 'Keep in dry room environment. Wipe with soft cotton. Avoid water exposure.'
  },
  'Pochampally': {
    origin: 'Bhoodan Pochampally, Yadadri Bhuvanagiri, Telangana',
    gi_status: 'GI Tagged (Geographical Indication No. 4)',
    technique: 'Intricate double ikat (Pagdu Bandhu) where both warp and weft threads are tied and resist-dyed before precision handloom weaving.',
    sustainability: 'Pure mulberry silk and combed cotton hand-spun on traditional charkhas, preserving hand-weaving ecosystems.',
    preservation: 'UNESCO Tentative Heritage craft maintaining mathematical warp symmetry passed through generations.',
    care: 'Dry clean recommended for initial washes; hand wash in cold water with mild silk detergent.'
  },
  'Kutch': {
    origin: 'Nirona & Khavda, Kutch, Gujarat',
    gi_status: 'GI Tagged & UNESCO Recognized Craft',
    technique: 'Castor oil boiled into viscous residue, mixed with cold earth pigments, and drawn on fabric using a 6-inch iron stylus.',
    sustainability: 'Zero chemical dyes, 100% natural castor oil derivatives and hand-spun organic Kala cotton.',
    preservation: 'Practiced exclusively by single master family lineage in Gujarat, preserving rare folk art.',
    care: 'Gently steam iron on reverse side; spot clean only to preserve raised oil pigment textures.'
  },
  'Coir': {
    origin: 'Alappuzha & Kollam, Kerala ("God\'s Own Country")',
    gi_status: 'GI Tagged (Geographical Indication No. 8)',
    technique: 'Naturally retted coconut husks beaten into golden fiber, spun into yarn on spinning wheels, and hand-loomed.',
    sustainability: '100% biodegradable upcycled agricultural byproduct with high acoustic and thermal insulation.',
    preservation: 'Backbone of rural coastal women artisans in Kerala’s backwaters.',
    care: 'Shake outside to remove loose dust. Vacuum gently with brush attachment.'
  },
  'Varanasi': {
    origin: 'Varanasi, Uttar Pradesh (Holy City of Kashi)',
    gi_status: 'GI Tagged (Geographical Indication No. 457)',
    technique: 'Seasoned Eucalyptus and Koir wood turned on hand lathes, polished with dried Talc and natural shellac.',
    sustainability: 'Eco-safe timber from planned forestry plantations, natural non-toxic resin finishing.',
    preservation: 'Replaces toxic plastic novelties with biodegradable sacred folk figurines.',
    care: 'Keep away from damp areas. Buff with dry flannel cloth.'
  }
};

/**
 * Generate smart product recommendations using content-based heuristic scoring
 */
export const getRecommendations = async ({ productId, userId, categoryId, limit = 6 }) => {
  const allProducts = memoryStore.products.map(enrichProduct);
  const targetProduct = productId ? allProducts.find(p => p.id === productId) : null;
  const targetArtisan = targetProduct ? memoryStore.artisans.find(a => a.id === targetProduct.artisan_id) : null;

  // Collect user context if userId is provided
  let userCategoryAffinities = new Map();
  let userArtisanAffinities = new Map();

  if (userId) {
    // Check user orders
    const userOrders = memoryStore.orders.filter(o => o.user_id === userId);
    userOrders.forEach(order => {
      order.items?.forEach(item => {
        const prod = allProducts.find(p => p.id === item.product_id);
        if (prod) {
          userCategoryAffinities.set(prod.category_id, (userCategoryAffinities.get(prod.category_id) || 0) + 3);
          userArtisanAffinities.set(prod.artisan_id, (userArtisanAffinities.get(prod.artisan_id) || 0) + 3);
        }
      });
    });

    // Check user wishlist
    const userWishlist = memoryStore.wishlist.filter(w => w.user_id === userId);
    userWishlist.forEach(item => {
      const prod = allProducts.find(p => p.id === item.product_id);
      if (prod) {
        userCategoryAffinities.set(prod.category_id, (userCategoryAffinities.get(prod.category_id) || 0) + 2);
        userArtisanAffinities.set(prod.artisan_id, (userArtisanAffinities.get(prod.artisan_id) || 0) + 2);
      }
    });
  }

  // Score candidate products
  const scored = allProducts
    .filter(p => p.id !== productId && p.stock > 0)
    .map(p => {
      let score = 50; // baseline score
      let reasons = [];

      const candidateArtisan = memoryStore.artisans.find(a => a.id === p.artisan_id);

      // 1. If recommended relative to a specific product
      if (targetProduct) {
        // Same category
        if (p.category_id === targetProduct.category_id) {
          score += 30;
          reasons.push(`Complements other ${p.category_name} items`);
        }

        // Same artisan
        if (p.artisan_id === targetProduct.artisan_id) {
          score += 25;
          reasons.push(`Handmade by master artisan ${p.artisan_name}`);
        }

        // Same State / Geographic craft cluster
        if (targetArtisan && candidateArtisan && targetArtisan.state === candidateArtisan.state) {
          score += 15;
          reasons.push(`Rooted in the same ${candidateArtisan.state} craft tradition`);
        }

        // Price proximity (within 35%)
        const priceRatio = Math.abs(p.price - targetProduct.price) / targetProduct.price;
        if (priceRatio <= 0.35) {
          score += 10;
          reasons.push(`Similar price tier`);
        }
      }

      // 2. User profile affinity
      if (userCategoryAffinities.has(p.category_id)) {
        const catPoints = userCategoryAffinities.get(p.category_id) * 5;
        score += Math.min(catPoints, 25);
        reasons.push(`Aligns with your artisan craft preferences`);
      }

      if (userArtisanAffinities.has(p.artisan_id)) {
        score += 20;
        reasons.push(`From an artisan studio you follow`);
      }

      // 3. Category match if categoryId is passed
      if (categoryId && p.category_id === categoryId) {
        score += 25;
        reasons.push(`Popular in ${p.category_name}`);
      }

      // 4. Quality & Popularity
      if (p.average_rating >= 4.7) {
        score += 12;
        reasons.push(`Top-rated heritage craftsmanship (★${p.average_rating})`);
      } else if (p.average_rating >= 4.4) {
        score += 8;
      }

      // Cap score between 65% and 99% for realistic presentation
      const matchScore = Math.min(Math.max(score, 68), 98);

      // Primary AI rationale
      const primaryReason = reasons.length > 0
        ? reasons[0]
        : `Handpicked traditional authentic craft by ${p.artisan_name}`;

      return {
        ...p,
        recommendation_score: matchScore,
        ai_reason: primaryReason,
        match_tags: reasons.slice(0, 3)
      };
    });

  // Sort descending by recommendation_score
  scored.sort((a, b) => b.recommendation_score - a.recommendation_score);

  return scored.slice(0, Number(limit));
};

/**
 * Generate rich cultural provenance insight & care guide for an artisan product
 */
export const getCraftInsight = (productId) => {
  const product = memoryStore.products.find(p => p.id === productId);
  if (!product) return null;

  const artisan = memoryStore.artisans.find(a => a.id === product.artisan_id);
  const category = memoryStore.categories.find(c => c.id === product.category_id);
  const craftStory = memoryStore.craft_stories.find(s => s.artisan_id === product.artisan_id);

  // Match cultural knowledge base entry
  let matchedKey = Object.keys(CULTURAL_KNOWLEDGE_BASE).find(key =>
    product.name.toLowerCase().includes(key.toLowerCase()) ||
    (product.craft_type && product.craft_type.toLowerCase().includes(key.toLowerCase())) ||
    (artisan && artisan.craft_type.toLowerCase().includes(key.toLowerCase())) ||
    (category && category.name.toLowerCase().includes(key.toLowerCase()))
  );

  const kb = matchedKey ? CULTURAL_KNOWLEDGE_BASE[matchedKey] : null;

  return {
    productId: product.id,
    productName: product.name,
    craftType: product.craft_type || (artisan ? artisan.craft_type : 'Traditional Indian Craft'),
    artisanName: artisan ? artisan.name : 'Master Artisan',
    artisanLocation: artisan ? `${artisan.location}, ${artisan.state}` : 'India',
    artisanExperience: artisan ? `${artisan.experience} years` : 'Over two decades',
    giTagged: kb ? kb.gi_status.includes('GI Tagged') : false,
    giStatus: kb ? kb.gi_status : 'Authentic Traditional Indian Handicraft',
    heritageOrigin: kb ? kb.origin : `Indigenous regional artisan guild of ${artisan ? artisan.state : 'India'}, practiced over generations.`,
    craftTechnique: kb ? kb.technique : `Meticulously handcrafted using authentic hand tools, natural material selection (${product.material}), and generational knowledge.`,
    sustainabilityFootprint: kb ? kb.sustainability : `Zero plastic; constructed with eco-friendly renewable ${product.material} minimizing industrial carbon emissions.`,
    culturalPreservation: kb ? kb.preservation : `Directly supports traditional handicraft livelihoods and prevents the extinction of handmade folk arts.`,
    careInstructions: kb ? kb.care : `Handle with gentle artisan care. Clean with a soft dry lint-free cloth and keep away from prolonged moisture.`,
    storyExcerpt: craftStory ? craftStory.excerpt : (artisan ? artisan.description : 'Preserving the heartbeat of Indian traditional craft.'),
    aiGeneratedAt: new Date().toISOString()
  };
};

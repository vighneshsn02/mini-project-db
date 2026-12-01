// ============================================================================
// AI Recommended Products Component
// Content-based heuristic recommendation engine with AI match scores & rationale
// ============================================================================

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Sparkles, ShoppingBag, Heart, Check, Star, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice } from '../../utils/formatters';

const API_BASE = 'http://localhost:5000/api';

export const RecommendedProducts = ({
  productId = null,
  categoryId = null,
  limit = 4,
  title = "Curated For You: Handcrafted Treasures",
  subtitle = "Intelligent recommendations matched by cultural craft tradition, materials, and artisan guilds"
}) => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addedMap, setAddedMap] = useState({});

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    fetchRecommendations();
  }, [productId, categoryId]);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('artisan_token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const params = { limit };
      if (productId) params.productId = productId;
      if (categoryId) params.categoryId = categoryId;

      const res = await axios.get(`${API_BASE}/ai/recommendations`, {
        params,
        headers
      });

      if (res.data.success) {
        setRecommendations(res.data.recommendations || []);
      }
    } catch (err) {
      console.error('Failed to load recommendations:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAddedMap(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedMap(prev => ({ ...prev, [product.id]: false }));
    }, 1800);
  };

  const handleToggleWishlist = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  if (loading) {
    return (
      <div className="py-10">
        <div className="flex items-center space-x-2 mb-6">
          <div className="w-6 h-6 rounded-full bg-amber-200 animate-pulse"></div>
          <div className="h-6 w-64 bg-stone-200 rounded animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(n => (
            <div key={n} className="bg-white rounded-2xl p-4 border border-stone-200 animate-pulse">
              <div className="aspect-square bg-stone-200 rounded-xl mb-4"></div>
              <div className="h-4 bg-stone-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-stone-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <section className="py-10 border-t border-stone-200/80">
      {/* Section Header with AI Badge */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-200/60 text-xs font-bold text-amber-900 mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
            <span>Smart Cultural Match Engine</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
            {title}
          </h2>
          <p className="text-stone-600 text-sm mt-1 max-w-2xl">
            {subtitle}
          </p>
        </div>

        <Link
          to="/products"
          className="hidden md:inline-flex items-center text-sm font-semibold text-terracotta-600 hover:text-terracotta-700 transition-colors group mt-4 md:mt-0"
        >
          <span>Explore All Crafts</span>
          <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Grid of Recommended Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recommendations.map((product) => {
          const isFavorited = isInWishlist(product.id);
          const isAdded = addedMap[product.id];

          return (
            <div
              key={product.id}
              className="group bg-white rounded-2xl border border-stone-200/80 shadow-sm hover:shadow-craft-hover transition-all duration-300 flex flex-col overflow-hidden relative"
            >
              {/* Image & Overlay Badges */}
              <div className="relative aspect-square overflow-hidden bg-stone-100">
                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </Link>

                {/* Match Score Badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-stone-900/85 backdrop-blur-md text-amber-300 text-[11px] font-bold shadow-md flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span>{product.recommendation_score || 92}% Match</span>
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={(e) => handleToggleWishlist(e, product)}
                  className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all shadow-sm ${
                    isFavorited
                      ? 'bg-red-50 text-red-600'
                      : 'bg-white/85 text-stone-600 hover:bg-white hover:text-red-500'
                  }`}
                  title={isFavorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col">
                {/* AI Rationale Tag */}
                <div className="mb-2">
                  <span className="inline-block text-[11px] font-semibold text-terracotta-800 bg-terracotta-50 border border-terracotta-200/60 px-2.5 py-0.5 rounded-lg line-clamp-1">
                    {product.ai_reason || 'Handcrafted Heritage'}
                  </span>
                </div>

                {/* Category & Rating */}
                <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                  <span className="font-medium">{product.category_name}</span>
                  <div className="flex items-center text-amber-600 font-bold">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500 mr-1" />
                    <span>{product.average_rating || 5.0}</span>
                  </div>
                </div>

                {/* Product Name */}
                <Link
                  to={`/products/${product.id}`}
                  className="font-serif text-base font-bold text-stone-900 group-hover:text-terracotta-600 transition-colors line-clamp-1 mb-1"
                >
                  {product.name}
                </Link>

                {/* Artisan Link */}
                <p className="text-xs text-stone-500 mb-3 truncate">
                  By{' '}
                  <span className="font-medium text-stone-700">
                    {product.artisan_name}
                  </span>
                </p>

                {/* Price & Add to Cart button */}
                <div className="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between">
                  <div className="text-base font-bold text-stone-900">
                    {formatPrice(product.price)}
                  </div>

                  <button
                    onClick={(e) => handleAddToCart(e, product)}
                    disabled={isAdded}
                    className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
                      isAdded
                        ? 'bg-forest-700 text-white'
                        : 'bg-stone-900 hover:bg-terracotta-600 text-white'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5 mr-1" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5 mr-1" />
                        <span>Add</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default RecommendedProducts;

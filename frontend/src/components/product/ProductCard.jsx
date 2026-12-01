// ============================================================================
// Product Card Component
// Handcrafted product tile with ratings, artisan badge, cart & wishlist triggers
// ============================================================================

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, MapPin, Check, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice } from '../../utils/formatters';
import RatingStars from '../common/RatingStars';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [added, setAdded] = useState(false);

  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="group bg-white rounded-2xl border border-stone-200/80 shadow-craft hover:shadow-craft-hover transition-all duration-300 flex flex-col overflow-hidden relative">
      
      {/* Product Image Container */}
      <div className="relative aspect-square overflow-hidden bg-stone-100">
        <Link to={`/products/${product.id}`}>
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </Link>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all shadow-sm ${
            isFavorited
              ? 'bg-red-50 text-red-600'
              : 'bg-white/80 text-stone-600 hover:bg-white hover:text-red-500'
          }`}
          title={isFavorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-red-500 text-red-500' : ''}`} />
        </button>

        {/* Category Pill */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 text-stone-800 backdrop-blur-md shadow-sm border border-stone-100">
            {product.category_name || 'Handicraft'}
          </span>
        </div>

        {/* Stock / Production Notice */}
        {product.stock <= 5 && product.stock > 0 && (
          <div className="absolute bottom-2 left-2 bg-amber-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-sm">
            Only {product.stock} left!
          </div>
        )}
      </div>

      {/* Product Meta Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Artisan & Location Line */}
          <div className="flex items-center justify-between text-xs text-stone-500 mb-1.5">
            <span className="font-medium text-terracotta-700 truncate max-w-[140px]">
              {product.artisan_name}
            </span>
            {product.artisan_location && (
              <span className="flex items-center truncate max-w-[120px] text-stone-400">
                <MapPin className="w-3 h-3 mr-0.5 flex-shrink-0 text-stone-400" />
                {product.artisan_location.split(',')[0]}
              </span>
            )}
          </div>

          {/* Product Title */}
          <Link to={`/products/${product.id}`} className="block group-hover:text-terracotta-600 transition-colors">
            <h3 className="font-serif font-bold text-stone-900 text-base line-clamp-1 leading-snug">
              {product.name}
            </h3>
          </Link>

          {/* Craft & Material Snippet */}
          <p className="text-xs text-stone-500 mt-1 line-clamp-1">
            {product.craft_type} • <span className="italic">{product.material}</span>
          </p>

          {/* Rating */}
          <div className="mt-2">
            <RatingStars
              rating={product.average_rating}
              reviewsCount={product.review_count}
              size="sm"
            />
          </div>
        </div>

        {/* Price & Add to Cart Footer */}
        <div className="pt-4 mt-3 border-t border-stone-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-stone-400 uppercase tracking-wider block font-medium">Price</span>
            <span className="text-lg font-bold text-stone-900 font-serif">
              {formatPrice(product.price)}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={added}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-sm ${
              added
                ? 'bg-emerald-600 text-white'
                : 'bg-terracotta-600 text-white hover:bg-terracotta-700 hover:shadow'
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

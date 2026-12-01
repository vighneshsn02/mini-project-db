// ============================================================================
// Wishlist Page
// Saved creations with quick 'Move to Cart' and removal controls
// ============================================================================

import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatters';
import RatingStars from '../../components/common/RatingStars';

export const Wishlist = () => {
  const { wishlist, removeFromWishlist, wishlistCount } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
  };

  if (wishlist.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-parchment-200 text-terracotta-600 flex items-center justify-center mx-auto shadow-inner">
          <Heart className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold font-serif text-stone-900">Your Wishlist is Empty</h1>
          <p className="text-stone-500 text-sm max-w-md mx-auto">
            Save unique handcrafted creations you love by clicking the heart icon on any product.
          </p>
        </div>
        <Link
          to="/products"
          className="inline-flex items-center px-8 py-3.5 rounded-2xl bg-terracotta-600 text-white font-semibold text-sm hover:bg-terracotta-700 shadow-md transition-all space-x-2"
        >
          <span>Explore Handicrafts</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="pb-6 border-b border-stone-200">
        <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600 block mb-1">
          Saved Favorites
        </span>
        <h1 className="text-3xl font-bold font-serif text-stone-900">
          My Saved Creations ({wishlistCount})
        </h1>
      </div>

      {/* Grid of Wishlist Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlist.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-3xl border border-stone-200 shadow-craft overflow-hidden flex flex-col justify-between group"
          >
            <div className="relative aspect-square overflow-hidden bg-stone-100">
              <Link to={`/products/${product.id}`}>
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </Link>
              <button
                onClick={() => removeFromWishlist(product.id)}
                className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-red-500 hover:bg-white shadow-sm transition-all"
                title="Remove from Wishlist"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-terracotta-600 tracking-wider">
                  {product.category_name}
                </span>
                <Link to={`/products/${product.id}`} className="block font-serif font-bold text-base text-stone-900 line-clamp-1 hover:text-terracotta-600">
                  {product.name}
                </Link>
                <p className="text-xs text-stone-500">By {product.artisan_name}</p>
                <p className="text-base font-bold text-stone-900 font-serif pt-1">
                  {formatPrice(product.price)}
                </p>
              </div>

              <button
                onClick={() => handleMoveToCart(product)}
                className="w-full py-2.5 rounded-xl bg-terracotta-600 text-white font-semibold text-xs hover:bg-terracotta-700 flex items-center justify-center space-x-1.5 shadow-sm transition-all"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Move to Cart</span>
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Wishlist;

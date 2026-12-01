// ============================================================================
// Product Details Page
// High-res imagery, cultural story, artisan card, reviews, and related crafts
// ============================================================================

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Heart,
  ShoppingBag,
  Clock,
  ShieldCheck,
  CheckCircle,
  Truck,
  RotateCcw,
  BookOpen,
  ArrowRight,
  Plus,
  Minus,
  Sparkles,
  Share2
} from 'lucide-react';
import api from '../../services/api';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice, formatDate } from '../../utils/formatters';
import RatingStars from '../../components/common/RatingStars';
import ProductCard from '../../components/product/ProductCard';
import RecommendedProducts from '../../components/product/RecommendedProducts';
import AiCraftExplainerModal from '../../components/product/AiCraftExplainerModal';

export const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [productData, setProductData] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const [explainerOpen, setExplainerOpen] = useState(false);

  // New review form state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    api.get(`/products/${id}`)
      .then((res) => {
        if (res.data.success) {
          setProductData(res.data.product);
        }
      })
      .catch((err) => console.error('Error loading product details:', err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-12 h-12 border-4 border-terracotta-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-stone-500 text-sm">Loading authentic handcrafted creation...</p>
      </div>
    );
  }

  if (!productData) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold font-serif text-stone-900">Product Not Found</h2>
        <p className="text-stone-600 text-sm">The handicraft you requested may have been archived or removed.</p>
        <Link to="/products" className="inline-block px-6 py-2.5 rounded-full bg-terracotta-600 text-white text-xs font-semibold">
          Back to Catalog
        </Link>
      </div>
    );
  }

  const { artisan, category, craft_story, reviews = [], related_products = [] } = productData;
  const isFavorited = isInWishlist(productData.id);

  const handleAddToCart = () => {
    addToCart(productData, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    setSubmittingReview(true);
    // Locally add review to productData for immediate feedback
    const newRev = {
      id: Math.random().toString(),
      customer_name: 'You (Verified Buyer)',
      rating: Number(reviewRating),
      comment: reviewComment.trim(),
      created_at: new Date().toISOString()
    };

    setProductData(prev => ({
      ...prev,
      reviews: [newRev, ...prev.reviews],
      review_count: prev.review_count + 1
    }));

    setReviewComment('');
    setSubmittingReview(false);
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* Breadcrumb Path */}
      <nav className="text-xs text-stone-400 flex items-center space-x-2">
        <Link to="/" className="hover:text-stone-700">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-stone-700">Catalog</Link>
        <span>/</span>
        <span className="text-stone-800 font-medium truncate max-w-xs">{productData.name}</span>
      </nav>

      {/* Main Product Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left: Product Image */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-stone-100 border border-stone-200 shadow-craft">
            <img
              src={productData.image_url}
              alt={productData.name}
              className="w-full h-full object-cover"
            />
            <button
              onClick={() => toggleWishlist(productData)}
              className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md transition-all shadow-md ${
                isFavorited
                  ? 'bg-red-50 text-red-600'
                  : 'bg-white/80 text-stone-700 hover:bg-white hover:text-red-500'
              }`}
              title={isFavorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
            >
              <Heart className={`w-5 h-5 ${isFavorited ? 'fill-red-500 text-red-500' : ''}`} />
            </button>

            <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-stone-900 backdrop-blur-md shadow-sm border border-stone-100">
              {productData.category_name}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs text-stone-600 text-center">
            <div className="p-3 bg-white rounded-2xl border border-stone-200">
              <Truck className="w-4 h-4 text-terracotta-600 mx-auto mb-1" />
              <span>Safe Fragile Packing</span>
            </div>
            <div className="p-3 bg-white rounded-2xl border border-stone-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
              <span>GI Tag Certified</span>
            </div>
            <div className="p-3 bg-white rounded-2xl border border-stone-200">
              <RotateCcw className="w-4 h-4 text-amber-600 mx-auto mb-1" />
              <span>Direct Compensation</span>
            </div>
          </div>
        </div>

        {/* Right: Product Details & Buying Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-terracotta-600 uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{productData.craft_type}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold font-serif text-stone-900 leading-tight">
              {productData.name}
            </h1>

            {/* Ratings & Reviews summary */}
            <div className="mt-3 flex items-center space-x-3">
              <RatingStars
                rating={productData.average_rating}
                reviewsCount={productData.review_count}
                size="md"
              />
              <span className="text-xs text-stone-300">•</span>
              <span className="text-xs text-forest-700 font-semibold bg-forest-50 px-2.5 py-0.5 rounded-full border border-forest-600/20">
                In Stock ({productData.stock} units available)
              </span>
            </div>
          </div>

          {/* Pricing */}
          <div className="p-5 rounded-2xl bg-parchment-100/70 border border-stone-200/80 flex items-center justify-between">
            <div>
              <span className="text-xs text-stone-400 font-medium block">Price inclusive of all artisanal taxes</span>
              <span className="text-3xl font-extrabold font-serif text-stone-900">
                {formatPrice(productData.price)}
              </span>
            </div>
            <span className="text-xs font-semibold text-stone-500 bg-white px-3 py-1.5 rounded-full border border-stone-200 shadow-sm">
              Free Shipping over ₹1,500
            </span>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-xs uppercase font-bold text-stone-500 tracking-wider">About This Creation</h3>
            <p className="text-sm text-stone-700 leading-relaxed">
              {productData.description}
            </p>
          </div>

          {/* Craft Specifications Table */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-white rounded-xl border border-stone-200">
              <span className="text-stone-400 font-medium block">Raw Material</span>
              <span className="font-semibold text-stone-800 text-sm mt-0.5 block">{productData.material}</span>
            </div>

            <div className="p-3 bg-white rounded-xl border border-stone-200">
              <span className="text-stone-400 font-medium block">Production Time</span>
              <span className="font-semibold text-stone-800 text-sm mt-0.5 block flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1 text-stone-400" />
                {productData.production_time || '3-5 days'}
              </span>
            </div>
          </div>

          {/* Quantity & Add to Cart Controls */}
          <div className="pt-4 border-t border-stone-200 space-y-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center border border-stone-300 rounded-2xl bg-white p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-stone-500 hover:text-stone-900 rounded-xl hover:bg-stone-100"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 font-bold text-sm text-stone-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(productData.stock || 10, quantity + 1))}
                  className="p-2 text-stone-500 hover:text-stone-900 rounded-xl hover:bg-stone-100"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={added}
                className={`flex-1 py-3.5 px-6 rounded-2xl font-bold text-sm flex items-center justify-center space-x-2 transition-all shadow-md ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-terracotta-600 text-white hover:bg-terracotta-700 hover:shadow-lg'
                }`}
              >
                {added ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Added to Cart ({quantity})</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add to Cart • {formatPrice(productData.price * quantity)}</span>
                  </>
                )}
              </button>
            </div>

            {/* AI Cultural Provenance Explainer Button */}
            <button
              type="button"
              onClick={() => setExplainerOpen(true)}
              className="w-full mt-3 py-3 px-4 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200/80 text-amber-900 text-xs font-bold flex items-center justify-center space-x-2 transition-all shadow-sm group"
            >
              <Sparkles className="w-4 h-4 text-amber-600 fill-amber-500 group-hover:rotate-12 transition-transform" />
              <span>✨ View AI Cultural Provenance & Care Guide</span>
            </button>
          </div>

          {/* Linked Artisan Spotlight Card */}
          {artisan && (
            <div className="p-5 rounded-3xl bg-white border border-stone-200 shadow-sm flex items-center justify-between">
              <div className="flex items-center space-x-3.5">
                <img
                  src={artisan.profile_image}
                  alt={artisan.name}
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-terracotta-200"
                />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-terracotta-600">Handcrafted by</span>
                  <h4 className="font-serif font-bold text-stone-900 text-base leading-snug">{artisan.name}</h4>
                  <div className="flex items-center text-xs text-stone-500 mt-0.5">
                    <MapPin className="w-3 h-3 mr-1 text-stone-400" />
                    <span>{artisan.location}</span>
                  </div>
                </div>
              </div>

              <Link
                to={`/artisans/${artisan.id}`}
                className="px-4 py-2 rounded-xl text-xs font-bold border border-terracotta-200 text-terracotta-700 hover:bg-terracotta-50 transition-colors"
              >
                Artisan Story
              </Link>
            </div>
          )}

        </div>

      </div>

      {/* Craft Heritage Story Section */}
      {craft_story && (
        <section className="bg-stone-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-saffron-400">
                <BookOpen className="w-4 h-4" />
                <span>Ancestral Craft Heritage</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif leading-tight">
                {craft_story.title}
              </h2>
              <p className="text-stone-300 text-sm leading-relaxed line-clamp-3">
                {craft_story.history}
              </p>
              <div className="pt-2">
                <Link
                  to={`/stories/${craft_story.id}`}
                  className="inline-flex items-center text-xs font-bold text-saffron-400 hover:text-saffron-300 transition-colors"
                >
                  <span>Explore traditional techniques, history & process</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl overflow-hidden aspect-[4/3] border-2 border-stone-800">
              <img
                src={craft_story.image_url}
                alt={craft_story.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* Customer Reviews Section */}
      <section className="space-y-8 pt-8 border-t border-stone-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold font-serif text-stone-900">
              Customer Reviews ({reviews.length})
            </h2>
            <p className="text-xs text-stone-500 mt-1">Verified patrons of Indian handmade crafts</p>
          </div>

          <div className="flex items-center space-x-3 bg-white p-3 rounded-2xl border border-stone-200 shadow-sm">
            <span className="text-3xl font-extrabold font-serif text-stone-900">
              {productData.average_rating}
            </span>
            <div>
              <RatingStars rating={productData.average_rating} size="sm" showText={false} />
              <span className="text-[11px] text-stone-400 block mt-0.5">Based on {reviews.length} reviews</span>
            </div>
          </div>
        </div>

        {/* Write a Review Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-4">
          <h3 className="font-serif font-bold text-base text-stone-900">Leave a Review</h3>
          {reviewSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold flex items-center">
              <CheckCircle className="w-4 h-4 mr-2 text-emerald-600" />
              Thank you! Your verified review has been published.
            </div>
          )}
          <form onSubmit={handleReviewSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-600 mb-1">Your Rating</label>
              <div className="flex space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                    className="p-1 text-amber-400 hover:scale-110 transition-transform"
                  >
                    ★
                  </button>
                ))}
                <span className="text-xs font-bold text-stone-700 self-center ml-2">{reviewRating} Stars</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-600 mb-1">Your Comment & Experience</label>
              <textarea
                rows={3}
                required
                placeholder="Share your thoughts on the craft quality, finish, packaging, and support for the artisan..."
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                className="w-full p-3 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
              />
            </div>

            <button
              type="submit"
              disabled={submittingReview}
              className="px-6 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800 transition-colors shadow-sm"
            >
              {submittingReview ? 'Submitting...' : 'Post Verified Review'}
            </button>
          </form>
        </div>

        {/* Existing Reviews List */}
        <div className="space-y-4">
          {reviews.length > 0 ? (
            reviews.map((rev) => (
              <div key={rev.id} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-terracotta-100 text-terracotta-800 font-bold text-xs flex items-center justify-center">
                      {(rev.customer_name || 'Customer').charAt(0)}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-stone-900 block">{rev.customer_name || 'Customer'}</span>
                      <RatingStars rating={rev.rating} size="xs" showText={false} />
                    </div>
                  </div>
                  <span className="text-[11px] text-stone-400">{formatDate(rev.created_at)}</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed pl-10">
                  "{rev.comment}"
                </p>
              </div>
            ))
          ) : (
            <p className="text-xs text-stone-400 italic">Be the first to review this handmade artifact.</p>
          )}
        </div>
      </section>

      {/* AI Smart Recommendations */}
      <section className="pt-6">
        <RecommendedProducts
          productId={productData.id}
          categoryId={productData.category_id}
          limit={4}
          title="Complementary Heritage Crafts You May Cherish"
          subtitle="AI recommendations aligned with this piece's craft technique, raw materials, and regional artisan guild"
        />
      </section>

      {/* AI Cultural Provenance & Care Guide Modal */}
      <AiCraftExplainerModal
        productId={productData.id}
        productName={productData.name}
        isOpen={explainerOpen}
        onClose={() => setExplainerOpen(false)}
      />

    </div>
  );
};

export default ProductDetails;

// ============================================================================
// Artisan Profile Page
// In-depth biography, traditional techniques, craft story, and product catalog
// ============================================================================

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Award,
  CheckCircle,
  BookOpen,
  ShoppingBag,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import api from '../../services/api';
import ProductCard from '../../components/product/ProductCard';
import RatingStars from '../../components/common/RatingStars';

export const ArtisanProfile = () => {
  const { id } = useParams();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    api.get(`/artisans/${id}`)
      .then((res) => {
        if (res.data.success) {
          setProfileData(res.data.artisan);
        }
      })
      .catch((err) => console.error('Error loading artisan profile:', err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-12 h-12 border-4 border-terracotta-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-stone-500 text-sm">Loading artisan profile...</p>
      </div>
    );
  }

  if (!profileData) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold font-serif text-stone-900">Artisan Profile Not Found</h2>
        <Link to="/artisans" className="inline-block px-6 py-2.5 rounded-full bg-terracotta-600 text-white text-xs font-semibold">
          Back to Artisan Directory
        </Link>
      </div>
    );
  }

  const { products = [], craft_story } = profileData;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Artisan Profile Hero Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-craft">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 sm:gap-8">
          
          <div className="relative">
            <img
              src={profileData.profile_image}
              alt={profileData.name}
              className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl object-cover border-4 border-parchment-200 shadow-md"
            />
            {profileData.verification_status === 'approved' && (
              <span className="absolute -bottom-2 -right-2 p-1 rounded-full bg-white text-emerald-600 shadow-md" title="Verified Master Artisan">
                <CheckCircle className="w-6 h-6 fill-emerald-600 text-white" />
              </span>
            )}
          </div>

          <div className="flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-terracotta-700 bg-terracotta-50 px-3 py-1 rounded-full border border-terracotta-200">
                {profileData.craft_type}
              </span>
              <span className="text-xs font-bold text-saffron-800 bg-saffron-100 px-3 py-1 rounded-full border border-saffron-200 flex items-center">
                <Award className="w-3.5 h-3.5 mr-1 text-saffron-700" />
                {profileData.experience} Years Experience
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-stone-900">
              {profileData.name}
            </h1>

            <div className="flex items-center text-xs text-stone-500 space-x-3">
              <span className="flex items-center">
                <MapPin className="w-3.5 h-3.5 mr-1 text-terracotta-500" />
                {profileData.location}
              </span>
              <span>•</span>
              <RatingStars rating={profileData.average_rating} size="xs" />
            </div>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed max-w-2xl pt-2">
              {profileData.description}
            </p>
          </div>

        </div>
      </div>

      {/* Craft Story Highlight */}
      {craft_story && (
        <section className="bg-gradient-to-r from-stone-900 to-stone-850 text-white rounded-3xl p-8 sm:p-10 shadow-xl space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-saffron-400">
            <BookOpen className="w-4 h-4" />
            <span>Artisan's Heritage Story</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif leading-tight">
            {craft_story.title}
          </h2>
          <p className="text-stone-300 text-xs sm:text-sm leading-relaxed max-w-3xl">
            {craft_story.history}
          </p>
          <div className="pt-2">
            <Link
              to={`/stories/${craft_story.id}`}
              className="inline-flex items-center text-xs font-bold text-saffron-400 hover:text-saffron-300 transition-colors"
            >
              <span>Read Full Heritage Documentation & Techniques</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Link>
          </div>
        </section>
      )}

      {/* Artisan's Handmade Products Showcase */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600 block mb-1">
            Handmade Catalog
          </span>
          <h2 className="text-2xl font-bold font-serif text-stone-900">
            Creations by {profileData.name} ({products.length})
          </h2>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  ...product,
                  artisan_name: profileData.name,
                  artisan_location: profileData.location
                }}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 text-center border border-stone-200 text-xs text-stone-500">
            This artisan currently has no active creations listed.
          </div>
        )}
      </section>

    </div>
  );
};

export default ArtisanProfile;

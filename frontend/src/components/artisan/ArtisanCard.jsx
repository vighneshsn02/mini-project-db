// ============================================================================
// Artisan Card Component
// Profiles highlighting master craftspeople, workshops, and traditional skills
// ============================================================================

import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Award, CheckCircle, ArrowRight } from 'lucide-react';
import RatingStars from '../common/RatingStars';

export const ArtisanCard = ({ artisan }) => {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-craft hover:shadow-craft-hover transition-all duration-300 p-5 flex flex-col justify-between group">
      <div>
        {/* Header: Avatar & Experience */}
        <div className="flex items-start justify-between mb-4">
          <div className="relative">
            <img
              src={artisan.profile_image}
              alt={artisan.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-terracotta-200 group-hover:scale-105 transition-transform"
            />
            {artisan.verification_status === 'approved' && (
              <span
                className="absolute -bottom-1 -right-1 p-0.5 rounded-full bg-white text-emerald-600 shadow-sm"
                title="Verified Traditional Artisan"
              >
                <CheckCircle className="w-4 h-4 fill-emerald-600 text-white" />
              </span>
            )}
          </div>

          <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full bg-saffron-100 text-saffron-800 border border-saffron-200">
            <Award className="w-3 h-3 mr-1 text-saffron-700" />
            {artisan.experience} yrs exp
          </span>
        </div>

        {/* Name & Specialization */}
        <Link to={`/artisans/${artisan.id}`} className="block group-hover:text-terracotta-600 transition-colors">
          <h3 className="font-serif font-bold text-lg text-stone-900 leading-snug">
            {artisan.name}
          </h3>
        </Link>

        <p className="text-xs font-semibold text-terracotta-600 mt-0.5">
          {artisan.craft_type}
        </p>

        {/* Location */}
        <div className="flex items-center text-xs text-stone-500 mt-2">
          <MapPin className="w-3.5 h-3.5 mr-1 text-stone-400 flex-shrink-0" />
          <span className="truncate">{artisan.location}</span>
        </div>

        {/* Bio Excerpt */}
        <p className="text-xs text-stone-600 mt-3 line-clamp-2 leading-relaxed">
          {artisan.description}
        </p>
      </div>

      {/* Footer Stats & CTA */}
      <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between">
        <div>
          <RatingStars rating={artisan.average_rating || 4.9} size="xs" />
          <span className="text-[11px] text-stone-400 block mt-0.5">
            {artisan.product_count ?? 3} Handmade Works
          </span>
        </div>

        <Link
          to={`/artisans/${artisan.id}`}
          className="inline-flex items-center text-xs font-bold text-terracotta-600 hover:text-terracotta-700 group-hover:translate-x-0.5 transition-all"
        >
          <span>View Profile</span>
          <ArrowRight className="w-3.5 h-3.5 ml-1" />
        </Link>
      </div>
    </div>
  );
};

export default ArtisanCard;

// ============================================================================
// Rating Stars Component
// Visual star representation with rating score and review count
// ============================================================================

import React from 'react';
import { Star } from 'lucide-react';

export const RatingStars = ({ rating = 5, reviewsCount, showText = true, size = 'sm' }) => {
  const numRating = Number(rating) || 5;
  const starSize = size === 'lg' ? 'w-5 h-5' : size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';

  return (
    <div className="inline-flex items-center space-x-1">
      <div className="flex text-amber-500">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${starSize} ${
              star <= Math.round(numRating)
                ? 'fill-amber-400 text-amber-400'
                : 'fill-stone-200 text-stone-200'
            }`}
          />
        ))}
      </div>
      {showText && (
        <span className="text-xs font-semibold text-stone-700 ml-1">
          {numRating.toFixed(1)}
          {reviewsCount !== undefined && (
            <span className="text-stone-400 font-normal ml-0.5">({reviewsCount})</span>
          )}
        </span>
      )}
    </div>
  );
};

export default RatingStars;

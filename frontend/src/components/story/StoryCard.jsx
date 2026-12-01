// ============================================================================
// Craft Heritage Story Card
// Cultural storytelling tile highlighting traditional history and techniques
// ============================================================================

import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, MapPin, ArrowRight } from 'lucide-react';

export const StoryCard = ({ story }) => {
  return (
    <article className="bg-white rounded-2xl border border-stone-200 shadow-craft hover:shadow-craft-hover transition-all duration-300 overflow-hidden flex flex-col group">
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
        <img
          src={story.image_url}
          alt={story.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-white px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center space-x-1">
          <MapPin className="w-3 h-3 text-terracotta-400" />
          <span>{story.region || 'India'}</span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-terracotta-600 block mb-1">
            {story.craft_name}
          </span>
          <Link to={`/stories/${story.id}`}>
            <h3 className="font-serif font-bold text-stone-900 text-lg leading-snug group-hover:text-terracotta-600 transition-colors line-clamp-2">
              {story.title}
            </h3>
          </Link>
          <p className="text-xs text-stone-600 mt-2 line-clamp-3 leading-relaxed">
            {story.history}
          </p>
        </div>

        <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-xs">
          <span className="text-stone-400 font-medium">By {story.artisan_name}</span>
          <Link
            to={`/stories/${story.id}`}
            className="inline-flex items-center font-bold text-terracotta-600 hover:text-terracotta-700 group-hover:translate-x-0.5 transition-all"
          >
            <span>Read Story</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default StoryCard;

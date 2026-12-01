// ============================================================================
// Craft Heritage Stories Directory Page
// Educational hub for indigenous Indian craft histories and folklore
// ============================================================================

import React, { useEffect, useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import api from '../../services/api';
import StoryCard from '../../components/story/StoryCard';

export const Stories = () => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/stories')
      .then(res => {
        if (res.data.success) {
          setStories(res.data.stories);
        }
      })
      .catch(err => console.error('Error fetching stories:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-parchment-200 to-amber-100/50 rounded-3xl p-8 sm:p-12 border border-stone-200">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-terracotta-700 flex items-center">
            <BookOpen className="w-3.5 h-3.5 mr-1.5" />
            <span>Living Craft Chronicles</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif text-stone-900 leading-tight">
            Indian Craft Heritage Stories
          </h1>
          <p className="text-stone-600 text-sm leading-relaxed">
            Every traditional handicraft carries thousands of years of cultural memory, natural resource stewardship, and sacred geometry. Discover the ancestral histories behind Indian craft forms.
          </p>
        </div>
      </div>

      {/* Stories Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-white rounded-2xl h-80 animate-pulse border border-stone-200" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      )}

    </div>
  );
};

export default Stories;

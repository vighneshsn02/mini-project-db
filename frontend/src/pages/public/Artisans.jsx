// ============================================================================
// Artisan Directory Page
// Search, regional state filtering, master craftspeople profiles
// ============================================================================

import React, { useEffect, useState } from 'react';
import { Search, MapPin, Sparkles, Filter, X } from 'lucide-react';
import api from '../../services/api';
import ArtisanCard from '../../components/artisan/ArtisanCard';

export const Artisans = () => {
  const [artisans, setArtisans] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedState, setSelectedState] = useState('all');
  const [loading, setLoading] = useState(true);

  const states = [
    'Karnataka',
    'Bihar',
    'West Bengal',
    'Rajasthan',
    'Gujarat',
    'Telangana',
    'Kerala',
    'Uttar Pradesh'
  ];

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (selectedState !== 'all') params.set('state', selectedState);

    api.get(`/artisans?${params.toString()}`)
      .then(res => {
        if (res.data.success) {
          setArtisans(res.data.artisans);
        }
      })
      .catch(err => console.error('Error fetching artisans:', err))
      .finally(() => setLoading(false));
  }, [search, selectedState]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl">
        <div className="max-w-2xl space-y-3 relative z-10">
          <span className="text-xs font-bold uppercase tracking-wider text-saffron-400 flex items-center">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            <span>Living Heritage Custodians</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif leading-tight">
            Meet the Master Artisans
          </h1>
          <p className="text-stone-300 text-sm leading-relaxed">
            Every creation on this platform carries the wisdom of ancestral lineages. Discover the master weavers, terracotta sculptors, wood turners, and folk artists preserving India's cultural identity.
          </p>
        </div>
      </div>

      {/* Search & State Filter Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search by artisan name, craft (e.g. Bamboo, Ikat, Bidri)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-10 py-2.5 rounded-2xl border border-stone-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500 shadow-sm"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3.5 top-3 text-stone-400 hover:text-stone-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* State Filter Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedState('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedState === 'all'
                ? 'bg-terracotta-600 text-white shadow-sm'
                : 'bg-white border border-stone-200 text-stone-700 hover:border-terracotta-300'
            }`}
          >
            All States
          </button>
          {states.map((st) => (
            <button
              key={st}
              onClick={() => setSelectedState(st)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedState === st
                  ? 'bg-terracotta-600 text-white shadow-sm'
                  : 'bg-white border border-stone-200 text-stone-700 hover:border-terracotta-300'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Directory Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="bg-white rounded-2xl h-64 animate-pulse border border-stone-200 p-5" />
          ))}
        </div>
      ) : artisans.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {artisans.map((artisan) => (
            <ArtisanCard key={artisan.id} artisan={artisan} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 space-y-3">
          <h3 className="text-lg font-bold font-serif text-stone-900">No artisans found</h3>
          <p className="text-xs text-stone-500">Try changing your search term or selecting All States.</p>
        </div>
      )}

    </div>
  );
};

export default Artisans;

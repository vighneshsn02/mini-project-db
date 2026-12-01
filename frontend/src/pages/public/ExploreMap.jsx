// ============================================================================
// Explore Artisan Map Page (/explore-map)
// Interactive Pan-India Heritage GIS Map with regional filters & studio drawer
// ============================================================================

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  Compass,
  MapPin,
  Search,
  Filter,
  RefreshCw,
  Star,
  Award,
  ArrowRight,
  Sparkles,
  Layers
} from 'lucide-react';
import ArtisanMap from '../../components/artisan/ArtisanMap';

const API_BASE = 'http://localhost:5000/api';

export const ExploreMap = () => {
  const [artisans, setArtisans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedCraft, setSelectedCraft] = useState('all');
  const [selectedArtisan, setSelectedArtisan] = useState(null);

  useEffect(() => {
    fetchArtisans();
  }, []);

  const fetchArtisans = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(`${API_BASE}/artisans`);
      if (res.data.success) {
        setArtisans(res.data.artisans || []);
      }
    } catch (err) {
      console.error('Failed to load artisan map data:', err);
      setError('Unable to load artisan coordinates. Please verify your connection.');
    } finally {
      setLoading(false);
    }
  };

  // Derive unique states and craft types
  const states = ['all', ...new Set(artisans.map(a => a.state).filter(Boolean))];
  const craftTypes = ['all', ...new Set(artisans.map(a => a.craft_type).filter(Boolean))];

  // Filtered artisans list
  const filteredArtisans = artisans.filter(a => {
    const matchesSearch =
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.craft_type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (a.district && a.district.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesState = selectedState === 'all' || a.state === selectedState;
    const matchesCraft = selectedCraft === 'all' || a.craft_type === selectedCraft;

    return matchesSearch && matchesState && matchesCraft;
  });

  const handleReset = () => {
    setSearchQuery('');
    setSelectedState('all');
    setSelectedCraft('all');
    setSelectedArtisan(null);
  };

  return (
    <div className="min-h-screen bg-parchment-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-terracotta-900 via-stone-900 to-terracotta-950 rounded-3xl p-6 sm:p-10 text-white shadow-xl mb-8 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-terracotta-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold tracking-wide text-amber-300 mb-4">
              <Compass className="w-3.5 h-3.5" />
              <span>Interactive GIS Heritage Atlas</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">
              Explore India's Living Heritage Map
            </h1>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              Navigate across geographic craft clusters from the terracotta kilns of Bankura to the 
              Bidriware metallurgy of the Deccan. Connect directly with rural craftsmen preserving 
              UNESCO and GI-certified traditions.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <div className="text-xl sm:text-2xl font-serif font-bold text-amber-400">10+ Hubs</div>
              <div className="text-xs text-stone-300">Verified Guild Workshops</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-serif font-bold text-amber-400">8 States</div>
              <div className="text-xs text-stone-300">Regional Traditions</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-serif font-bold text-amber-400">100% Direct</div>
              <div className="text-xs text-stone-300">Zero Middlemen</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-serif font-bold text-amber-400">GI Tagged</div>
              <div className="text-xs text-stone-300">Authentic Provenance</div>
            </div>
          </div>
        </div>

        {/* Filters & Control Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-stone-200 mb-6 flex flex-col md:flex-row items-stretch md:items-center gap-4 justify-between">
          <div className="flex-1 flex flex-col sm:flex-row items-center gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search artisan, craft, town..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-stone-300 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-terracotta-500 focus:bg-white transition-all"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
            </div>

            {/* State Filter */}
            <div className="relative w-full sm:w-48">
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full pl-3 pr-8 py-2 text-sm rounded-xl border border-stone-300 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-terracotta-500 transition-all cursor-pointer capitalize"
              >
                <option value="all">All States</option>
                {states.filter(s => s !== 'all').map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            {/* Craft Filter */}
            <div className="relative w-full sm:w-56">
              <select
                value={selectedCraft}
                onChange={(e) => setSelectedCraft(e.target.value)}
                className="w-full pl-3 pr-8 py-2 text-sm rounded-xl border border-stone-300 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-terracotta-500 transition-all cursor-pointer"
              >
                <option value="all">All Craft Traditions</option>
                {craftTypes.filter(c => c !== 'all').map((craft) => (
                  <option key={craft} value={craft}>{craft}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Reset / Status */}
          <div className="flex items-center justify-between sm:justify-end gap-3">
            <span className="text-xs font-semibold text-stone-500">
              Showing <span className="text-terracotta-700 font-bold">{filteredArtisans.length}</span> workshops
            </span>
            <button
              onClick={handleReset}
              className="inline-flex items-center px-3 py-2 text-xs font-semibold text-stone-700 hover:text-terracotta-700 bg-stone-100 hover:bg-stone-200 rounded-xl transition-colors"
              title="Reset View to Pan-India"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
              <span>Reset Map</span>
            </button>
          </div>
        </div>

        {/* Main Content Layout: Sidebar + Interactive Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Artisan Workshop Cards Drawer (5 cols on lg) */}
          <div className="lg:col-span-5 flex flex-col space-y-3 max-h-[700px] overflow-y-auto pr-1">
            {loading ? (
              <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl border border-stone-200">
                <RefreshCw className="w-8 h-8 text-terracotta-600 animate-spin mb-3" />
                <p className="text-sm font-medium text-stone-600">Plotting artisan workshops across India...</p>
              </div>
            ) : error ? (
              <div className="p-6 bg-red-50 border border-red-200 rounded-2xl text-center">
                <p className="text-sm text-red-700 font-medium mb-3">{error}</p>
                <button
                  onClick={fetchArtisans}
                  className="px-4 py-2 bg-red-600 text-white text-xs font-bold rounded-xl"
                >
                  Retry
                </button>
              </div>
            ) : filteredArtisans.length === 0 ? (
              <div className="p-8 bg-white rounded-2xl border border-stone-200 text-center">
                <Layers className="w-10 h-10 text-stone-400 mx-auto mb-2" />
                <h4 className="font-serif font-bold text-stone-800 text-base mb-1">No Artisans Found</h4>
                <p className="text-xs text-stone-500 mb-4">No workshops match your current search or state filters.</p>
                <button
                  onClick={handleReset}
                  className="px-3.5 py-1.5 text-xs font-bold bg-terracotta-600 text-white rounded-xl"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredArtisans.map((artisan) => {
                const isSelected = selectedArtisan?.id === artisan.id;

                return (
                  <div
                    key={artisan.id}
                    onClick={() => setSelectedArtisan(artisan)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer text-left bg-white ${
                      isSelected
                        ? 'border-terracotta-500 ring-2 ring-terracotta-200 shadow-md bg-terracotta-50/20'
                        : 'border-stone-200 hover:border-terracotta-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-start space-x-3.5">
                      <img
                        src={artisan.profile_image}
                        alt={artisan.name}
                        className="w-16 h-16 rounded-xl object-cover border border-stone-200 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-stone-100 text-stone-700">
                            {artisan.state}
                          </span>
                          <div className="flex items-center text-xs font-bold text-stone-800">
                            <Star className="w-3 h-3 text-amber-500 fill-amber-500 mr-1" />
                            {artisan.average_rating || 4.9}
                          </div>
                        </div>

                        <h3 className="font-serif text-base font-bold text-stone-900 truncate">
                          {artisan.name}
                        </h3>
                        <p className="text-xs font-semibold text-terracotta-700 truncate">
                          {artisan.craft_type}
                        </p>

                        <div className="flex items-center text-xs text-stone-500 mt-1">
                          <MapPin className="w-3 h-3 mr-1 text-stone-400 shrink-0" />
                          <span className="truncate">{artisan.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedArtisan(artisan);
                        }}
                        className="text-xs font-bold text-terracotta-600 hover:text-terracotta-700 inline-flex items-center"
                      >
                        <Compass className="w-3.5 h-3.5 mr-1" />
                        <span>Locate on Map</span>
                      </button>

                      <Link
                        to={`/artisans/${artisan.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs font-semibold text-stone-600 hover:text-stone-900 inline-flex items-center group"
                      >
                        <span>View Studio</span>
                        <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Interactive Leaflet Map (7 cols on lg) */}
          <div className="lg:col-span-7">
            <div className="sticky top-24">
              <ArtisanMap
                artisans={filteredArtisans}
                selectedArtisan={selectedArtisan}
                onSelectArtisan={(artisan) => setSelectedArtisan(artisan)}
                height="650px"
              />

              {/* Informational Footer beneath map */}
              <div className="mt-3 bg-white p-3.5 rounded-xl border border-stone-200 flex items-center justify-between text-xs text-stone-600">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-terracotta-600 inline-block shadow-sm"></span>
                  <span className="font-medium">Click on any terracotta marker to zoom into the artisan workshop.</span>
                </div>
                <div className="hidden sm:flex items-center text-stone-400 text-[11px]">
                  <span>OpenStreetMap GIS Provider</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ExploreMap;

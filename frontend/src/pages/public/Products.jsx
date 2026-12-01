// ============================================================================
// Products Catalog Page
// Search, Category Filtering, Price Bands, Rating Filters & Sorting
// ============================================================================

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  Filter,
  SlidersHorizontal,
  X,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import api from '../../services/api';
import ProductCard from '../../components/product/ProductCard';

export const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter States initialized from URL params
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedSort, setSelectedSort] = useState(searchParams.get('sort') || 'newest');
  const [priceRange, setPriceRange] = useState(searchParams.get('priceRange') || 'all');
  const [minRating, setMinRating] = useState(searchParams.get('rating') || '');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Fetch categories on mount
  useEffect(() => {
    api.get('/categories')
      .then(res => {
        if (res.data.success) setCategories(res.data.categories);
      })
      .catch(err => console.error('Error fetching categories:', err));
  }, []);

  // Fetch products whenever filters change
  useEffect(() => {
    const fetchFilteredProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        if (selectedCategory && selectedCategory !== 'all') params.set('category', selectedCategory);
        if (selectedSort) params.set('sort', selectedSort);
        if (minRating) params.set('rating', minRating);

        // Price bands
        if (priceRange === 'under500') {
          params.set('maxPrice', '500');
        } else if (priceRange === '500to1500') {
          params.set('minPrice', '500');
          params.set('maxPrice', '1500');
        } else if (priceRange === '1500to3000') {
          params.set('minPrice', '1500');
          params.set('maxPrice', '3000');
        } else if (priceRange === 'over3000') {
          params.set('minPrice', '3000');
        }

        const res = await api.get(`/products?${params.toString()}`);
        if (res.data.success) {
          setProducts(res.data.products);
        }
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFilteredProducts();
  }, [search, selectedCategory, selectedSort, priceRange, minRating]);

  // Reset all filters
  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setSelectedSort('newest');
    setPriceRange('all');
    setMinRating('');
    setSearchParams({});
  };

  const hasActiveFilters = Boolean(
    search || (selectedCategory && selectedCategory !== 'all') || priceRange !== 'all' || minRating
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-parchment-200/60 to-terracotta-100/40 rounded-3xl p-6 sm:p-10 border border-stone-200">
        <span className="text-xs font-bold uppercase tracking-wider text-terracotta-700 block mb-1">
          Indian Handicraft Market
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-stone-900">
          Handmade Creations Catalog
        </h1>
        <p className="text-stone-600 text-sm max-w-xl mt-2">
          Discover authentic handcrafted artifacts created with natural sustainable materials directly by master artisans across India.
        </p>
      </div>

      {/* Main Filter & Search Control Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        
        {/* Search Field */}
        <div className="relative flex-1 max-w-lg">
          <input
            type="text"
            placeholder="Search by product name, artisan, craft type, material..."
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

        {/* Sorting Dropdown & Mobile Filter Toggle */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="md:hidden flex items-center space-x-1.5 px-4 py-2.5 rounded-2xl border border-stone-300 bg-white text-sm font-semibold text-stone-700 shadow-sm"
          >
            <SlidersHorizontal className="w-4 h-4 text-terracotta-600" />
            <span>Filters</span>
          </button>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-stone-500 font-medium hidden sm:inline">Sort:</span>
            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              className="px-3 py-2.5 rounded-2xl border border-stone-300 bg-white text-xs sm:text-sm font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-terracotta-500 shadow-sm"
            >
              <option value="newest">Newest Arrivals</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating_desc">Highest Customer Rating</option>
              <option value="name_asc">Alphabetical (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Pills Slider */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
            selectedCategory === 'all'
              ? 'bg-terracotta-600 text-white shadow-sm'
              : 'bg-white border border-stone-200 text-stone-700 hover:border-terracotta-300'
          }`}
        >
          All Categories
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.name)}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat.name
                ? 'bg-terracotta-600 text-white shadow-sm'
                : 'bg-white border border-stone-200 text-stone-700 hover:border-terracotta-300'
            }`}
          >
            {cat.name} ({cat.product_count})
          </button>
        ))}
      </div>

      {/* Main Grid & Sidebar Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Sidebar Filters (Desktop) */}
        <aside className="hidden md:block space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-6">
            
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <span className="font-serif font-bold text-stone-900 text-sm flex items-center">
                <Filter className="w-4 h-4 text-terracotta-600 mr-2" />
                Refine Search
              </span>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="text-xs text-terracotta-600 hover:underline flex items-center"
                >
                  <RotateCcw className="w-3 h-3 mr-1" />
                  Reset
                </button>
              )}
            </div>

            {/* Price Bands */}
            <div>
              <h4 className="text-xs uppercase font-bold text-stone-700 tracking-wider mb-3">
                Price Range
              </h4>
              <div className="space-y-2 text-xs">
                {[
                  { id: 'all', label: 'All Prices' },
                  { id: 'under500', label: 'Under ₹500' },
                  { id: '500to1500', label: '₹500 - ₹1,500' },
                  { id: '1500to3000', label: '₹1,500 - ₹3,000' },
                  { id: 'over3000', label: 'Over ₹3,000' },
                ].map((band) => (
                  <label key={band.id} className="flex items-center space-x-2 cursor-pointer text-stone-600 hover:text-stone-900">
                    <input
                      type="radio"
                      name="priceRange"
                      checked={priceRange === band.id}
                      onChange={() => setPriceRange(band.id)}
                      className="text-terracotta-600 focus:ring-terracotta-500"
                    />
                    <span>{band.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Rating Filter */}
            <div className="pt-4 border-t border-stone-100">
              <h4 className="text-xs uppercase font-bold text-stone-700 tracking-wider mb-3">
                Minimum Rating
              </h4>
              <div className="space-y-2 text-xs">
                {[
                  { val: '', label: 'All Ratings' },
                  { val: '4.5', label: '4.5 ★ & above' },
                  { val: '4.0', label: '4.0 ★ & above' },
                  { val: '3.0', label: '3.0 ★ & above' },
                ].map((item) => (
                  <label key={item.val} className="flex items-center space-x-2 cursor-pointer text-stone-600 hover:text-stone-900">
                    <input
                      type="radio"
                      name="ratingFilter"
                      checked={minRating === item.val}
                      onChange={() => setMinRating(item.val)}
                      className="text-terracotta-600 focus:ring-terracotta-500"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Authenticity Guarantee */}
            <div className="p-4 rounded-2xl bg-parchment-100/70 border border-parchment-300 text-xs text-stone-700 space-y-1.5">
              <div className="flex items-center font-bold text-forest-700">
                <Sparkles className="w-3.5 h-3.5 mr-1" />
                <span>GI Tag Protected</span>
              </div>
              <p className="text-[11px] text-stone-500 leading-normal">
                Crafts on this portal are directly sourced from authentic artisan guilds.
              </p>
            </div>

          </div>
        </aside>

        {/* Product Grid (Takes 3 columns on desktop) */}
        <div className="md:col-span-3 space-y-6">
          
          {/* Active filters pill indicators */}
          {hasActiveFilters && (
            <div className="flex items-center flex-wrap gap-2 text-xs">
              <span className="text-stone-400">Active filters:</span>
              {search && (
                <span className="px-2.5 py-1 bg-stone-200 text-stone-800 rounded-full flex items-center">
                  Keyword: "{search}"
                  <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => setSearch('')} />
                </span>
              )}
              {selectedCategory !== 'all' && (
                <span className="px-2.5 py-1 bg-terracotta-100 text-terracotta-800 rounded-full flex items-center">
                  Category: {selectedCategory}
                  <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => setSelectedCategory('all')} />
                </span>
              )}
              {priceRange !== 'all' && (
                <span className="px-2.5 py-1 bg-amber-100 text-amber-900 rounded-full flex items-center">
                  Price: {priceRange}
                  <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => setPriceRange('all')} />
                </span>
              )}
              <button
                onClick={resetFilters}
                className="text-xs text-terracotta-600 hover:underline font-semibold ml-2"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Results Counter */}
          <div className="text-xs text-stone-500 font-medium">
            Showing <span className="font-bold text-stone-900">{products.length}</span> authentic handicrafts
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="bg-white rounded-2xl h-80 animate-pulse border border-stone-200 p-4 space-y-4">
                  <div className="bg-stone-100 h-44 rounded-xl" />
                  <div className="h-4 bg-stone-100 rounded w-3/4" />
                  <div className="h-3 bg-stone-100 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 space-y-4">
              <div className="w-16 h-16 rounded-full bg-parchment-200 text-terracotta-600 flex items-center justify-center mx-auto">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-serif text-stone-900">
                No handicrafts match your criteria
              </h3>
              <p className="text-sm text-stone-500 max-w-sm mx-auto">
                Try widening your price range, searching for different keywords, or selecting another craft category.
              </p>
              <button
                onClick={resetFilters}
                className="px-6 py-2.5 rounded-full bg-terracotta-600 text-white text-xs font-semibold hover:bg-terracotta-700 shadow-sm"
              >
                Reset All Filters
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default Products;

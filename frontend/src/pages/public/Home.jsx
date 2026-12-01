// ============================================================================
// Home Page
// Hero, Popular Categories, Featured Handicrafts, Artisan Spotlight, Stories & How It Works
// ============================================================================

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  Truck,
  RotateCcw,
  CheckCircle2,
  MapPin
} from 'lucide-react';
import api from '../../services/api';
import ProductCard from '../../components/product/ProductCard';
import RecommendedProducts from '../../components/product/RecommendedProducts';
import ArtisanCard from '../../components/artisan/ArtisanCard';
import StoryCard from '../../components/story/StoryCard';

export const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [featuredArtisans, setFeaturedArtisans] = useState([]);
  const [craftStories, setCraftStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [catRes, prodRes, artRes, storyRes] = await Promise.all([
          api.get('/categories'),
          api.get('/products?limit=8'),
          api.get('/artisans'),
          api.get('/stories')
        ]);

        if (catRes.data.success) setCategories(catRes.data.categories);
        if (prodRes.data.success) setFeaturedProducts(prodRes.data.products);
        if (artRes.data.success) setFeaturedArtisans(artRes.data.artisans.slice(0, 3));
        if (storyRes.data.success) setCraftStories(storyRes.data.stories.slice(0, 3));
      } catch (err) {
        console.error('Failed to load homepage data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-parchment-200/70 to-parchment-50 pt-16 pb-24 border-b border-stone-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-terracotta-100 border border-terracotta-200 text-terracotta-900 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-terracotta-600" />
                <span>Handmade Indian Heritage • Direct from Artisans</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-900 tracking-tight leading-[1.15] font-serif">
                Discover Handmade.<br />
                <span className="text-terracotta-600">Support Local.</span>
              </h1>

              <p className="text-stone-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Explore authentic handicrafts directly from local artisans and discover the stories, ancestral techniques, and soul behind every creation.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  to="/products"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-terracotta-600 text-white font-semibold shadow-lg shadow-terracotta-600/30 hover:bg-terracotta-700 hover:shadow-terracotta-700/40 transition-all flex items-center justify-center space-x-2 group"
                >
                  <span>Explore Handicrafts</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/artisans"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-white border border-stone-300 text-stone-800 font-semibold shadow-sm hover:border-terracotta-300 hover:text-terracotta-600 hover:bg-parchment-50 transition-all flex items-center justify-center"
                >
                  Meet Artisans
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-stone-200/80 max-w-lg mx-auto lg:mx-0 text-left">
                <div>
                  <p className="text-xl sm:text-2xl font-bold font-serif text-stone-900">100%</p>
                  <p className="text-xs text-stone-500 font-medium">Authentic Handmade</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold font-serif text-stone-900">Zero</p>
                  <p className="text-xs text-stone-500 font-medium">Middlemen Fees</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold font-serif text-stone-900">GI Tag</p>
                  <p className="text-xs text-stone-500 font-medium">Heritage Crafts</p>
                </div>
              </div>
            </div>

            {/* Hero Image Mosaic */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5]">
                  <img
                    src="/images/products/bamboo-basket.jpg"
                    alt="Artisan weaving bamboo"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating Artisan Card */}
                <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-stone-100 flex items-center space-x-3 max-w-xs">
                  <div className="p-2.5 rounded-xl bg-forest-50 text-forest-700">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-900">Direct Artisan Impact</p>
                    <p className="text-[11px] text-stone-500">100% of product revenue directly reaches artisan families.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. POPULAR CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600 block mb-1">
              Centuries of Tradition
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-stone-900">
              Popular Craft Categories
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs font-bold text-terracotta-600 hover:text-terracotta-700 inline-flex items-center mt-2 sm:mt-0"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-craft hover:shadow-craft-hover transition-all border border-stone-200"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/30 to-transparent flex flex-col justify-end p-4 text-white">
                <h3 className="font-serif font-bold text-sm sm:text-base group-hover:text-terracotta-300 transition-colors">
                  {cat.name}
                </h3>
                <span className="text-[11px] text-stone-300">
                  {cat.product_count} Creations
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED HANDICRAFTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600 block mb-1">
              Curated Showcase
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-stone-900">
              Featured Handicrafts
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs font-bold text-terracotta-600 hover:text-terracotta-700 inline-flex items-center mt-2 sm:mt-0"
          >
            <span>Browse Full Catalog ({featuredProducts.length} items)</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 3B. SMART AI RECOMMENDATION ENGINE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RecommendedProducts
          limit={4}
          title="AI Curated For You: Cultural Treasures"
          subtitle="Intelligent recommendations matching traditional craft practices, materials, and regional guilds"
        />
      </section>

      {/* 3C. INTERACTIVE HERITAGE MAP BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-stone-900 via-stone-850 to-terracotta-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl text-center lg:text-left z-10">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-300 text-xs font-bold border border-white/15">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>Interactive GIS Craft Atlas</span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              Explore 10 Authentic Artisan Hubs Across India
            </h3>
            <p className="text-stone-300 text-sm leading-relaxed">
              From Mithila art in Bihar to Bidriware silver inlay in Karnataka, visually discover where your favorite handcrafted items originate and connect directly with rural master guilds.
            </p>
            <div className="pt-2">
              <Link
                to="/explore-map"
                className="inline-flex items-center px-6 py-3 rounded-2xl bg-terracotta-600 hover:bg-terracotta-500 text-white font-bold text-sm shadow-lg shadow-terracotta-600/30 transition-all group"
              >
                <span>Launch Interactive Map</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full sm:w-auto z-10">
            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 text-center">
              <div className="font-serif text-3xl font-bold text-amber-400">10</div>
              <div className="text-xs text-stone-300 mt-1 font-medium">Artisan Studios</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 text-center">
              <div className="font-serif text-3xl font-bold text-amber-400">8</div>
              <div className="text-xs text-stone-300 mt-1 font-medium">Indian States</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 text-center">
              <div className="font-serif text-3xl font-bold text-amber-400">100%</div>
              <div className="text-xs text-stone-300 mt-1 font-medium">Fair Livelihood</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 text-center">
              <div className="font-serif text-3xl font-bold text-amber-400">GI Tag</div>
              <div className="text-xs text-stone-300 mt-1 font-medium">Cultural Heritage</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED ARTISANS SPOTLIGHT */}
      <section className="bg-parchment-200/50 py-16 border-y border-stone-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600 block mb-1">
                The Living Legends
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-stone-900">
                Meet the Master Artisans
              </h2>
            </div>
            <Link
              to="/artisans"
              className="text-xs font-bold text-terracotta-600 hover:text-terracotta-700 inline-flex items-center mt-2 sm:mt-0"
            >
              <span>Explore All 10 Master Artisans</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArtisans.map((artisan) => (
              <ArtisanCard key={artisan.id} artisan={artisan} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. CULTURAL CRAFT HERITAGE STORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600 block mb-1">
              Cultural Preservation
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-stone-900">
              Craft Heritage & Traditions
            </h2>
          </div>
          <Link
            to="/stories"
            className="text-xs font-bold text-terracotta-600 hover:text-terracotta-700 inline-flex items-center mt-2 sm:mt-0"
          >
            <span>Read All Heritage Stories</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {craftStories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600 block mb-1">
            Fair & Transparent
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-stone-900">
            How Local Artisan Market Works
          </h2>
          <p className="text-sm text-stone-600 mt-2">
            A sustainable ecosystem bridging traditional Indian handicraft heritage with conscious modern households.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white p-8 rounded-3xl border border-stone-200 text-center space-y-4 shadow-craft">
            <div className="w-14 h-14 rounded-2xl bg-terracotta-100 text-terracotta-600 font-bold font-serif text-xl flex items-center justify-center mx-auto">
              1
            </div>
            <h3 className="font-serif font-bold text-lg text-stone-900">
              Discover Authentic Crafts
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Explore handmade creations verified with regional GI indications, traditional raw materials, and genuine artisan certifications.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-stone-200 text-center space-y-4 shadow-craft">
            <div className="w-14 h-14 rounded-2xl bg-saffron-100 text-saffron-700 font-bold font-serif text-xl flex items-center justify-center mx-auto">
              2
            </div>
            <h3 className="font-serif font-bold text-lg text-stone-900">
              Learn Cultural Roots
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Understand the ancestral methods, natural dyes, and historical folklore behind each craft through dedicated heritage stories.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-stone-200 text-center space-y-4 shadow-craft">
            <div className="w-14 h-14 rounded-2xl bg-forest-50 text-forest-700 font-bold font-serif text-xl flex items-center justify-center mx-auto">
              3
            </div>
            <h3 className="font-serif font-bold text-lg text-stone-900">
              Direct Fair Compensation
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Orders go directly to the artisan's workshop with Cash on Delivery or digital payment, securing livelihoods for rural families.
            </p>
          </div>

        </div>
      </section>

      {/* 7. CALL TO ACTION: ARTISAN ONBOARDING */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl space-y-4 relative z-10">
            <span className="text-xs font-bold uppercase tracking-wider text-saffron-400">
              Are you a traditional craftsman or weaver?
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif leading-tight">
              Share Your Ancestral Craft with Conscious Patrons Across India
            </h2>
            <p className="text-stone-300 text-sm leading-relaxed">
              Create your artisan workshop profile in minutes. Showcase your handmade products, manage orders, and preserve your cultural heritage.
            </p>
            <div className="pt-2">
              <Link
                to="/register"
                className="inline-flex items-center px-6 py-3 rounded-xl bg-terracotta-600 text-white font-semibold hover:bg-terracotta-700 transition-colors shadow-lg"
              >
                <span>Register as an Artisan</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;

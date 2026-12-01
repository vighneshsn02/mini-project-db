// ============================================================================
// Craft Story Details Page
// Educational view: History, Region, Materials, Techniques, Process & Cultural Significance
// ============================================================================

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Layers,
  Wrench,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  BookOpen
} from 'lucide-react';
import api from '../../services/api';
import ProductCard from '../../components/product/ProductCard';

export const StoryDetails = () => {
  const { id } = useParams();
  const [storyData, setStoryData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    api.get(`/stories/${id}`)
      .then((res) => {
        if (res.data.success) {
          setStoryData(res.data.story);
        }
      })
      .catch((err) => console.error('Error loading craft story:', err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="w-12 h-12 border-4 border-terracotta-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-stone-500 text-sm">Documenting craft heritage...</p>
      </div>
    );
  }

  if (!storyData) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold font-serif text-stone-900">Story Not Found</h2>
        <Link to="/stories" className="inline-block px-6 py-2.5 rounded-full bg-terracotta-600 text-white text-xs font-semibold">
          Back to Heritage Stories
        </Link>
      </div>
    );
  }

  const { artisan, featured_products = [] } = storyData;

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Back Link */}
      <Link
        to="/stories"
        className="inline-flex items-center text-xs font-semibold text-stone-500 hover:text-terracotta-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1.5" />
        Back to Craft Stories
      </Link>

      {/* Hero Header */}
      <header className="space-y-4 text-center sm:text-left">
        <div className="inline-flex items-center space-x-2 bg-terracotta-100 text-terracotta-800 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-terracotta-600" />
          <span>{storyData.craft_name}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-stone-900 leading-tight">
          {storyData.title}
        </h1>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-stone-500 pt-1">
          <span className="flex items-center font-medium text-stone-700">
            <MapPin className="w-3.5 h-3.5 mr-1 text-terracotta-500" />
            {storyData.region}
          </span>
          <span>•</span>
          <span>Preserved by {storyData.artisan_name}</span>
        </div>
      </header>

      {/* Featured Large Media Banner */}
      <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[16/9] bg-stone-100">
        <img
          src={storyData.image_url}
          alt={storyData.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Structured Heritage Documentation Sections */}
      <div className="space-y-10 text-stone-700 text-sm sm:text-base leading-relaxed">
        
        {/* 1. Historical Background */}
        <section className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-3">
          <h2 className="font-serif font-bold text-xl sm:text-2xl text-stone-900 flex items-center">
            <BookOpen className="w-5 h-5 text-terracotta-600 mr-2.5" />
            1. History & Lineage
          </h2>
          <p className="text-stone-600 text-sm leading-relaxed whitespace-pre-line">
            {storyData.history}
          </p>
        </section>

        {/* 2. Cultural Significance */}
        <section className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-3">
          <h2 className="font-serif font-bold text-xl sm:text-2xl text-stone-900 flex items-center">
            <Sparkles className="w-5 h-5 text-saffron-600 mr-2.5" />
            2. Cultural Significance & Rituals
          </h2>
          <p className="text-stone-600 text-sm leading-relaxed">
            {storyData.cultural_significance}
          </p>
        </section>

        {/* 3. Raw Materials */}
        <section className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-3">
          <h2 className="font-serif font-bold text-xl sm:text-2xl text-stone-900 flex items-center">
            <Layers className="w-5 h-5 text-forest-700 mr-2.5" />
            3. Natural Raw Materials
          </h2>
          <p className="text-stone-600 text-sm leading-relaxed">
            {storyData.materials_used}
          </p>
        </section>

        {/* 4. Traditional Techniques & Tools */}
        <section className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-3">
          <h2 className="font-serif font-bold text-xl sm:text-2xl text-stone-900 flex items-center">
            <Wrench className="w-5 h-5 text-terracotta-600 mr-2.5" />
            4. Traditional Handcrafting Techniques
          </h2>
          <p className="text-stone-600 text-sm leading-relaxed">
            {storyData.traditional_techniques}
          </p>
        </section>

        {/* 5. Step-by-Step Manufacturing Process */}
        <section className="bg-stone-900 text-white p-8 sm:p-10 rounded-3xl shadow-xl space-y-4">
          <h2 className="font-serif font-bold text-xl sm:text-2xl text-saffron-400 flex items-center">
            <Clock className="w-5 h-5 mr-2.5" />
            5. Step-by-Step Production Process
          </h2>
          <p className="text-stone-300 text-sm leading-relaxed whitespace-pre-line">
            {storyData.manufacturing_process}
          </p>
        </section>

      </div>

      {/* Linked Artisan Spotlight */}
      {artisan && (
        <section className="p-6 rounded-3xl bg-parchment-100 border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <img
              src={artisan.profile_image}
              alt={artisan.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-terracotta-200"
            />
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-terracotta-600">Story Narrator & Artisan</span>
              <h3 className="font-serif font-bold text-stone-900 text-lg">{artisan.name}</h3>
              <p className="text-xs text-stone-500">{artisan.location} • {artisan.experience} yrs exp</p>
            </div>
          </div>
          <Link
            to={`/artisans/${artisan.id}`}
            className="px-5 py-2.5 rounded-xl bg-terracotta-600 text-white text-xs font-semibold hover:bg-terracotta-700 shadow-sm"
          >
            View Artisan Profile
          </Link>
        </section>
      )}

      {/* Related Products from this craft */}
      {featured_products.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-stone-200">
          <h2 className="text-2xl font-bold font-serif text-stone-900">
            Handcrafted Artifacts from this Heritage
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {featured_products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

    </article>
  );
};

export default StoryDetails;

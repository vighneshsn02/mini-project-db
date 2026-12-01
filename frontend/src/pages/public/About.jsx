// ============================================================================
// About Page
// Vision, Problem Statement, Objectives, and Indian Artisan Heritage Pledge
// ============================================================================

import React from 'react';
import { Compass, Heart, ShieldCheck, Sparkles, MapPin, Users, Award, Code2 } from 'lucide-react';

export const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 bg-terracotta-100 text-terracotta-800 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
          <Compass className="w-3.5 h-3.5 text-terracotta-600" />
          <span>Our Vision & Mission</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-stone-900 leading-tight">
          Preserving Indian Crafts. Empowering Rural Artisans.
        </h1>
        <p className="text-stone-600 text-base max-w-2xl mx-auto leading-relaxed">
          Local Artisan Handicraft & Market is a full-stack digital ecosystem engineered to bridge traditional Indian craftspeople directly with conscious patrons across the country.
        </p>
      </div>

      {/* The Problem & The Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-craft space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
            ⚠️
          </div>
          <h2 className="font-serif font-bold text-xl text-stone-900">
            The Problem We Solve
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            Traditional Indian handicraft knowledge is facing severe threats from mass factory reproductions and unfair intermediaries who retain up to 70% of profit margins, leaving master weavers and potters with unsustainable livelihoods.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-craft space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            ✨
          </div>
          <h2 className="font-serif font-bold text-xl text-stone-900">
            Our Proposed Platform
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            By eliminating extractive middlemen and providing direct e-commerce portals, educational craft heritage documentation, and regional geographic maps, we empower artisans with direct revenue, fair pricing, and inventory sovereignty.
          </p>
        </div>

      </div>

      {/* Core Objectives */}
      <section className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-sm space-y-6">
        <h2 className="font-serif font-bold text-2xl text-stone-900">
          Core Objectives
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs sm:text-sm text-stone-700">
          <div className="flex items-start space-x-3">
            <ShieldCheck className="w-5 h-5 text-terracotta-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="block text-stone-900 font-semibold mb-1">Direct Artisan Profiles</strong>
              <span>Every creation is directly attributed to the artisan's personal profile, experience, and geographical village origin.</span>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Sparkles className="w-5 h-5 text-terracotta-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="block text-stone-900 font-semibold mb-1">Cultural Heritage Preservation</strong>
              <span>Dedicated educational craft stories detailing traditional handcrafting techniques, natural materials, and folklore.</span>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <MapPin className="w-5 h-5 text-terracotta-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="block text-stone-900 font-semibold mb-1">Regional Discovery Map</strong>
              <span>Interactive Leaflet maps enabling conscious patrons to discover craft clusters across different Indian states.</span>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Award className="w-5 h-5 text-terracotta-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="block text-stone-900 font-semibold mb-1">Fair Compensation</strong>
              <span>Transparent simulated order management with Cash on Delivery and digital payment simulation.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Academic Notice */}
      <section className="bg-parchment-200/60 rounded-3xl p-8 border border-parchment-300 text-stone-700 text-xs sm:text-sm space-y-3">
        <div className="flex items-center space-x-2 font-bold text-terracotta-800">
          <Code2 className="w-4 h-4" />
          <span>Engineering Mini-Project Architecture</span>
        </div>
        <p className="leading-relaxed">
          Engineered using <strong>React.js (Vite)</strong>, <strong>Tailwind CSS</strong>, <strong>Node.js & Express.js</strong>, and <strong>Supabase / PostgreSQL</strong> with integrated role-based security, modular component hierarchies, and interactive Leaflet GIS mappings.
        </p>
      </section>

    </div>
  );
};

export default About;

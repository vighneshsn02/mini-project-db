// ============================================================================
// AI Cultural Provenance & Care Guide Modal
// Deep cultural breakdown, GI status, master technique & eco footprint
// ============================================================================

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Sparkles,
  Award,
  ShieldCheck,
  Feather,
  Leaf,
  HeartHandshake,
  CheckCircle2,
  X,
  Printer,
  Info
} from 'lucide-react';

const API_BASE = 'http://localhost:5000/api';

export const AiCraftExplainerModal = ({ productId, productName, isOpen, onClose }) => {
  const [insight, setInsight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen && productId) {
      fetchInsight();
    }
  }, [isOpen, productId]);

  const fetchInsight = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(`${API_BASE}/ai/explain/${productId}`);
      if (res.data.success) {
        setInsight(res.data.insight);
      }
    } catch (err) {
      console.error('Failed to load cultural insight:', err);
      setError('Unable to fetch cultural provenance details at this moment.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-terracotta-900 via-stone-900 to-terracotta-950 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-300 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>AI Cultural Heritage & Provenance Guide</span>
          </div>

          <h3 className="font-serif text-2xl font-bold text-white tracking-tight">
            {productName}
          </h3>
          <p className="text-xs text-stone-300 mt-1">
            Generated using our verified Indian traditional craft repository & artisan documentation.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
          {loading ? (
            <div className="py-12 text-center">
              <div className="w-10 h-10 border-4 border-terracotta-200 border-t-terracotta-600 rounded-full animate-spin mx-auto mb-3"></div>
              <p className="text-sm font-medium text-stone-600">Analyzing cultural lineage & artisan materials...</p>
            </div>
          ) : error ? (
            <div className="p-6 bg-red-50 text-red-700 text-center rounded-2xl">
              <p className="text-sm">{error}</p>
            </div>
          ) : insight ? (
            <>
              {/* GI / Heritage Verification Banner */}
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start space-x-3.5">
                <ShieldCheck className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                      Provenance Certification
                    </span>
                    {insight.giTagged && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-600 text-white text-[10px] font-bold">
                        GI Tagged
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-serif font-bold text-amber-950 mt-0.5">
                    {insight.giStatus}
                  </p>
                  <p className="text-xs text-amber-800/90 mt-1">
                    Authentic regional handicraft crafted by master artisan {insight.artisanName} in {insight.artisanLocation}.
                  </p>
                </div>
              </div>

              {/* Cultural Deep-Dive Grid */}
              <div className="space-y-4">
                {/* 1. Historical Origin */}
                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-xl bg-parchment-100 text-terracotta-700 shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                      Historical Origin & Provenance
                    </h4>
                    <p className="text-sm text-stone-800 font-medium mt-0.5 leading-relaxed">
                      {insight.heritageOrigin}
                    </p>
                  </div>
                </div>

                {/* 2. Handcrafted Technique */}
                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-xl bg-parchment-100 text-terracotta-700 shrink-0">
                    <Feather className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                      Master Artisan Technique
                    </h4>
                    <p className="text-sm text-stone-800 font-medium mt-0.5 leading-relaxed">
                      {insight.craftTechnique}
                    </p>
                  </div>
                </div>

                {/* 3. Eco-Footprint & Sustainability */}
                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-xl bg-forest-50 text-forest-700 shrink-0">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                      Sustainability & Eco-Impact
                    </h4>
                    <p className="text-sm text-stone-800 font-medium mt-0.5 leading-relaxed">
                      {insight.sustainabilityFootprint}
                    </p>
                  </div>
                </div>

                {/* 4. Cultural Preservation */}
                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-xl bg-amber-50 text-amber-800 shrink-0">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                      Livelihood & Heritage Preservation
                    </h4>
                    <p className="text-sm text-stone-800 font-medium mt-0.5 leading-relaxed">
                      {insight.culturalPreservation}
                    </p>
                  </div>
                </div>

                {/* 5. Care Guide */}
                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 mt-2">
                  <div className="flex items-center space-x-2 text-xs font-bold text-stone-800 mb-1">
                    <Info className="w-4 h-4 text-terracotta-600" />
                    <span>Master Craftsman Care & Longevity Guide</span>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {insight.careInstructions}
                  </p>
                </div>
              </div>
            </>
          ) : null}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center justify-between">
          <span className="text-[11px] text-stone-500">
            Certified by Local Artisan Network
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition-colors"
          >
            Close Guide
          </button>
        </div>

      </div>
    </div>
  );
};

export default AiCraftExplainerModal;

// ============================================================================
// Artisan Craft Heritage Story Editor
// Preserving folklore, techniques, materials, and ancestral knowledge
// ============================================================================

import React, { useState, useEffect } from 'react';
import { BookOpen, Sparkles, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export const CraftStoryEditor = () => {
  const { artisan, user } = useAuth();

  const [storyId, setStoryId] = useState(null);
  const [title, setTitle] = useState('');
  const [craftName, setCraftName] = useState(artisan?.craft_type || 'Traditional Bamboo Craft');
  const [region, setRegion] = useState(artisan?.location || 'Kumta, Karnataka');
  const [history, setHistory] = useState('');
  const [materialsUsed, setMaterialsUsed] = useState('');
  const [traditionalTechniques, setTraditionalTechniques] = useState('');
  const [culturalSignificance, setCulturalSignificance] = useState('');
  const [manufacturingProcess, setManufacturingProcess] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Find story for this artisan
    api.get('/stories')
      .then(res => {
        if (res.data.success) {
          const artisanId = artisan?.id || user?.artisan?.id;
          const myStory = res.data.stories.find(s => s.artisan_id === artisanId);
          if (myStory) {
            setStoryId(myStory.id);
            setTitle(myStory.title);
            setCraftName(myStory.craft_name);
            setRegion(myStory.region);
            setHistory(myStory.history);
            setMaterialsUsed(myStory.materials_used);
            setTraditionalTechniques(myStory.traditional_techniques);
            setCulturalSignificance(myStory.cultural_significance);
            setManufacturingProcess(myStory.manufacturing_process);
            setImageUrl(myStory.image_url);
          }
        }
      })
      .catch(err => console.error('Error fetching story:', err));
  }, [artisan, user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setNotice(null);

    const payload = {
      title,
      craft_name: craftName,
      region,
      history,
      materials_used: materialsUsed,
      traditional_techniques: traditionalTechniques,
      cultural_significance: culturalSignificance,
      manufacturing_process: manufacturingProcess,
      image_url: imageUrl
    };

    try {
      let res;
      if (storyId) {
        res = await api.put(`/stories/${storyId}`, payload);
      } else {
        res = await api.post('/stories', payload);
        if (res.data.success) {
          setStoryId(res.data.story.id);
        }
      }

      if (res.data.success) {
        setNotice('Craft heritage story saved and published to public education catalog.');
        setTimeout(() => setNotice(null), 4000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving craft heritage story.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="pb-6 border-b border-stone-200">
        <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600 block mb-1">
          Cultural Knowledge Preservation
        </span>
        <h1 className="text-3xl font-bold font-serif text-stone-900">
          Craft Heritage Documentation
        </h1>
        <p className="text-stone-500 text-xs mt-1">
          Educate customers on the history, natural dyes, and ancestral techniques that make your creations precious.
        </p>
      </div>

      {notice && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold flex items-center">
          <CheckCircle className="w-4 h-4 mr-2 text-emerald-600" />
          {notice}
        </div>
      )}

      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-craft space-y-6">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Story Headline / Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Bamboo Symphony: The Coastal Weaving Heritage of Kumta"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Craft Tradition Name</label>
            <input
              type="text"
              required
              value={craftName}
              onChange={(e) => setCraftName(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Regional Origins / District</label>
            <input
              type="text"
              required
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Heritage Photograph URL</label>
            <input
              type="url"
              placeholder="https://images.unsplash.com/..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1.5">1. Historical Lineage & Origins</label>
          <textarea
            rows={3}
            required
            placeholder="When did this craft originate? Which royal court or indigenous community fostered it?"
            value={history}
            onChange={(e) => setHistory(e.target.value)}
            className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1.5">2. Natural Raw Materials</label>
          <textarea
            rows={2}
            required
            placeholder="e.g. Timber bamboo, neem oil baths, turmeric and madder root botanical dyes..."
            value={materialsUsed}
            onChange={(e) => setMaterialsUsed(e.target.value)}
            className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1.5">3. Traditional Handcrafting Techniques & Tools</label>
          <textarea
            rows={2}
            required
            placeholder="e.g. Splitting culms with custom machetes, hand-planing pliable splints, twill base weaving..."
            value={traditionalTechniques}
            onChange={(e) => setTraditionalTechniques(e.target.value)}
            className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1.5">4. Step-by-Step Production Process</label>
          <textarea
            rows={3}
            required
            placeholder="1. Bamboo Selection & Harvesting... 2. Saline Boiling... 3. Slicing Splints... 4. Hand Weaving..."
            value={manufacturingProcess}
            onChange={(e) => setManufacturingProcess(e.target.value)}
            className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1.5">5. Cultural Significance & Rituals</label>
          <textarea
            rows={2}
            required
            placeholder="What does this craft represent in local festivals, weddings, and sacred folklore?"
            value={culturalSignificance}
            onChange={(e) => setCulturalSignificance(e.target.value)}
            className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
          />
        </div>

        <div className="pt-4 border-t border-stone-100 flex items-center justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3.5 rounded-2xl bg-terracotta-600 text-white font-bold text-xs hover:bg-terracotta-700 shadow-md transition-all flex items-center space-x-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>{saving ? 'Publishing Story...' : 'Save & Publish Craft Heritage'}</span>
          </button>
        </div>

      </form>

    </div>
  );
};

export default CraftStoryEditor;

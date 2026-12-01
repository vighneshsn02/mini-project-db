// ============================================================================
// Artisan Profile Management Page
// Updates workshop bio, specialization, years of experience, and workshop photo
// ============================================================================

import React, { useState, useEffect } from 'react';
import { User, MapPin, Award, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export const ArtisanProfileSettings = () => {
  const { artisan, user } = useAuth();

  const [name, setName] = useState(artisan?.name || user?.name || '');
  const [craftType, setCraftType] = useState(artisan?.craft_type || '');
  const [location, setLocation] = useState(artisan?.location || '');
  const [experience, setExperience] = useState(artisan?.experience || 10);
  const [description, setDescription] = useState(artisan?.description || '');
  const [profileImage, setProfileImage] = useState(artisan?.profile_image || '');

  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setNotice(null);

    const artisanId = artisan?.id || user?.artisan?.id;

    try {
      const res = await api.put(`/artisans/${artisanId}`, {
        name,
        craft_type: craftType,
        location,
        experience: Number(experience),
        description,
        profile_image: profileImage
      });

      if (res.data.success) {
        setNotice('Artisan workshop profile updated successfully.');
        setTimeout(() => setNotice(null), 3500);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error updating profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="pb-6 border-b border-stone-200">
        <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600 block mb-1">
          Workshop Profile
        </span>
        <h1 className="text-3xl font-bold font-serif text-stone-900">
          Artisan Studio Settings
        </h1>
        <p className="text-stone-500 text-xs mt-1">
          Keep your workshop address, experience, and biography updated for prospective customers.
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
            <label className="block font-semibold text-stone-700 mb-1.5">Artisan / Guild Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Craft Specialization</label>
            <input
              type="text"
              required
              value={craftType}
              onChange={(e) => setCraftType(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Workshop Village / Location</label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-stone-700 mb-1.5">Years of Ancestral Experience</label>
            <input
              type="number"
              min="1"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1.5">Artisan Biography & Philosophy</label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
          />
        </div>

        <div className="space-y-2 text-xs">
          <label className="block font-semibold text-stone-700">Profile Photograph URL</label>
          <input
            type="url"
            value={profileImage}
            onChange={(e) => setProfileImage(e.target.value)}
            className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
          />
          {profileImage && (
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-stone-200 mt-2">
              <img src={profileImage} alt="Profile preview" className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-stone-100 flex items-center justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3.5 rounded-2xl bg-terracotta-600 text-white font-bold text-xs hover:bg-terracotta-700 shadow-md transition-all flex items-center space-x-2"
          >
            <User className="w-4 h-4" />
            <span>{saving ? 'Updating...' : 'Save Profile Changes'}</span>
          </button>
        </div>

      </form>

    </div>
  );
};

export default ArtisanProfileSettings;

// ============================================================================
// Register Page
// Dual-role onboarding: Customer Account vs. Artisan Workshop Account
// ============================================================================

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, User, Store, Mail, Lock, Phone, MapPin, Award, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Register = () => {
  const [role, setRole] = useState('customer'); // 'customer' | 'artisan'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');

  // Artisan-specific fields
  const [craftType, setCraftType] = useState('Traditional Handicrafts');
  const [location, setLocation] = useState('');
  const [state, setState] = useState('Karnataka');
  const [experience, setExperience] = useState(5);
  const [description, setDescription] = useState('');

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const payload = {
      name,
      email,
      password,
      phone,
      role,
      ...(role === 'artisan' && {
        craft_type: craftType,
        location: location || `${state}, India`,
        state,
        experience,
        description
      })
    };

    const res = await register(payload);
    setLoading(false);

    if (res.success) {
      if (res.user.role === 'artisan') {
        navigate('/artisan/dashboard');
      } else {
        navigate('/products');
      }
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-12 space-y-8">
      
      {/* Brand Header */}
      <div className="text-center space-y-2">
        <Link to="/" className="inline-flex p-3 rounded-2xl bg-terracotta-500 text-white shadow-md mb-2">
          <Compass className="w-8 h-8" />
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-stone-900">
          Join the Artisan Community
        </h1>
        <p className="text-xs text-stone-500">
          Create an account to support local artisans or showcase your handmade creations
        </p>
      </div>

      {/* Role Selection Tabs */}
      <div className="grid grid-cols-2 gap-3 p-1.5 bg-stone-200/70 rounded-2xl">
        <button
          type="button"
          onClick={() => setRole('customer')}
          className={`flex items-center justify-center space-x-2 py-3 rounded-xl text-xs font-bold transition-all ${
            role === 'customer'
              ? 'bg-white text-stone-900 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <User className="w-4 h-4 text-terracotta-600" />
          <span>Customer Account</span>
        </button>

        <button
          type="button"
          onClick={() => setRole('artisan')}
          className={`flex items-center justify-center space-x-2 py-3 rounded-xl text-xs font-bold transition-all ${
            role === 'artisan'
              ? 'bg-white text-terracotta-700 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Store className="w-4 h-4 text-terracotta-600" />
          <span>Artisan Workshop</span>
        </button>
      </div>

      {/* Registration Card */}
      <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-craft space-y-6">
        
        {error && (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* General Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                {role === 'artisan' ? 'Artisan / Master Name' : 'Full Name'}
              </label>
              <input
                type="text"
                required
                placeholder={role === 'artisan' ? 'e.g. Rajesh Naik' : 'e.g. Aditi Rao'}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
              />
            </div>
          </div>

          {/* Artisan-Specific Fields */}
          {role === 'artisan' && (
            <div className="pt-4 border-t border-stone-100 space-y-4">
              <span className="text-xs font-bold text-terracotta-700 uppercase tracking-wider block">
                Artisan Workshop Details
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Traditional Craft Specialization
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bamboo Craft, Pottery, Handloom"
                    value={craftType}
                    onChange={(e) => setCraftType(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Workshop Location / Village
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Kumta, Uttara Kannada"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    State
                  </label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                  >
                    <option value="Karnataka">Karnataka</option>
                    <option value="Bihar">Bihar</option>
                    <option value="West Bengal">West Bengal</option>
                    <option value="Rajasthan">Rajasthan</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Telangana">Telangana</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Artisan Biography & Craft Philosophy
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell customers about your ancestral craft tradition, materials, and family legacy..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-terracotta-600 text-white font-semibold text-sm hover:bg-terracotta-700 transition-all shadow-md flex items-center justify-center space-x-2"
          >
            {loading ? (
              <span>Creating your profile...</span>
            ) : (
              <>
                <span>Complete Registration</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="pt-4 border-t border-stone-100 text-center text-xs text-stone-500">
          Already registered?{' '}
          <Link to="/login" className="font-bold text-terracotta-600 hover:underline">
            Sign In here
          </Link>
        </div>

      </div>

    </div>
  );
};

export default Register;

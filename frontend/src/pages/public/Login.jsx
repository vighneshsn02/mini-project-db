// ============================================================================
// Login Page
// Authentication with 1-click Demo credentials for Customer, Artisan, and Admin
// ============================================================================

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, Lock, Mail, ArrowRight, AlertCircle, Sparkles, UserCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      if (res.user.role === 'artisan') {
        navigate('/artisan/dashboard');
      } else if (res.user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/products');
      }
    } else {
      setError(res.message);
    }
  };

  // Quick Demo Autofill Helper (Extremely helpful for college viva demo)
  const autofill = (demoEmail, demoRole) => {
    setEmail(demoEmail);
    setPassword('Password123!');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-8">
      
      {/* Brand Header */}
      <div className="text-center space-y-2">
        <Link to="/" className="inline-flex p-3 rounded-2xl bg-terracotta-500 text-white shadow-md mb-2">
          <Compass className="w-8 h-8" />
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-stone-900">
          Welcome to Artisan Market
        </h1>
        <p className="text-xs text-stone-500">
          Sign in to manage your orders, wishlist, or artisan workshop
        </p>
      </div>

      {/* 1-Click Quick Demo Login Box */}
      <div className="bg-saffron-50/80 border border-saffron-200 rounded-3xl p-5 space-y-3 shadow-sm">
        <div className="flex items-center space-x-2 text-xs font-bold text-saffron-900 uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-saffron-600" />
          <span>Quick Demo Auto-Fill (Evaluator / Viva)</span>
        </div>
        <p className="text-[11px] text-stone-600">
          Click any role below to prefill realistic demo credentials:
        </p>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => autofill('aditi.rao@gmail.com', 'customer')}
            className="p-2 rounded-xl bg-white border border-saffron-300 text-xs font-semibold text-stone-800 hover:bg-saffron-100 hover:border-saffron-400 transition-all text-center shadow-xs"
          >
            Customer
            <span className="block text-[10px] text-stone-400 font-normal">Aditi Rao</span>
          </button>

          <button
            type="button"
            onClick={() => autofill('rajesh.naik@artisan.org', 'artisan')}
            className="p-2 rounded-xl bg-white border border-saffron-300 text-xs font-semibold text-terracotta-700 hover:bg-saffron-100 hover:border-saffron-400 transition-all text-center shadow-xs"
          >
            Artisan
            <span className="block text-[10px] text-stone-400 font-normal">Rajesh Naik</span>
          </button>

          <button
            type="button"
            onClick={() => autofill('admin@artisanmarket.org', 'admin')}
            className="p-2 rounded-xl bg-white border border-saffron-300 text-xs font-semibold text-forest-700 hover:bg-saffron-100 hover:border-saffron-400 transition-all text-center shadow-xs"
          >
            Admin
            <span className="block text-[10px] text-stone-400 font-normal">Master</span>
          </button>
        </div>
      </div>

      {/* Login Card */}
      <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-craft space-y-6">
        
        {error && (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
              />
              <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-stone-700">
                Password
              </label>
              <span className="text-[11px] text-stone-400">Demo: Password123!</span>
            </div>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
              />
              <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-2xl bg-terracotta-600 text-white font-semibold text-sm hover:bg-terracotta-700 transition-all shadow-md flex items-center justify-center space-x-2"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>Sign In to Account</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="pt-4 border-t border-stone-100 text-center text-xs text-stone-500">
          Don't have an account yet?{' '}
          <Link to="/register" className="font-bold text-terracotta-600 hover:underline">
            Register here
          </Link>
        </div>

      </div>

    </div>
  );
};

export default Login;

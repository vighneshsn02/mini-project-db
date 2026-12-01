// ============================================================================
// Artisan Portal Layout
// Sidebar navigation with workshop statistics and product management shortcuts
// ============================================================================

import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Store,
  LayoutDashboard,
  Package,
  PlusCircle,
  ShoppingBag,
  BookOpen,
  User,
  ArrowLeft,
  LogOut,
  Compass
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const ArtisanLayout = () => {
  const { user, artisan, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Workshop Overview', path: '/artisan/dashboard', icon: LayoutDashboard },
    { label: 'My Products', path: '/artisan/products', icon: Package },
    { label: 'Add New Product', path: '/artisan/products/add', icon: PlusCircle },
    { label: 'Workshop Orders', path: '/artisan/orders', icon: ShoppingBag },
    { label: 'Craft Heritage Story', path: '/artisan/story', icon: BookOpen },
    { label: 'Workshop Profile', path: '/artisan/profile', icon: User }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col md:flex-row font-sans">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-stone-900 text-stone-300 flex-shrink-0 flex flex-col justify-between border-r border-stone-800">
        <div>
          {/* Brand & Workshop Name */}
          <div className="p-6 border-b border-stone-800">
            <Link to="/" className="flex items-center space-x-2 text-white">
              <span className="p-2 rounded-xl bg-terracotta-600 text-white">
                <Store className="w-5 h-5" />
              </span>
              <div>
                <span className="font-serif font-bold text-base block text-white">Artisan Studio</span>
                <span className="text-[10px] text-terracotta-400 uppercase tracking-widest font-semibold">
                  {artisan?.craft_type || 'Master Workshop'}
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1 text-xs font-semibold">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all ${
                    isActive(item.path)
                      ? 'bg-terracotta-600 text-white shadow-md'
                      : 'text-stone-400 hover:text-white hover:bg-stone-800'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Profile & Return */}
        <div className="p-4 border-t border-stone-800 space-y-2">
          <Link
            to="/products"
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-medium text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Public Store</span>
          </Link>

          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="w-full flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-medium text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Artisan Content Area */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto">
        <Outlet />
      </main>

    </div>
  );
};

export default ArtisanLayout;

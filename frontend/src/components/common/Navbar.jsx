// ============================================================================
// Main Navigation Bar
// Responsive header with search, role badges, cart/wishlist counters
// ============================================================================

import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Compass,
  Search,
  ShoppingBag,
  Heart,
  User,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
  Store,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export const Navbar = () => {
  const { user, isAuthenticated, isArtisan, isAdmin, logout } = useAuth();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-terracotta-200/60 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center space-x-3 group">
            <span className="p-2.5 rounded-2xl bg-gradient-to-br from-terracotta-500 to-terracotta-700 text-white shadow-md group-hover:scale-105 transition-transform">
              <Compass className="w-6 h-6" />
            </span>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-stone-900 group-hover:text-terracotta-600 transition-colors">
                Local Artisan
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-terracotta-600 -mt-1">
                Handicraft & Market
              </span>
            </div>
          </Link>

          {/* Search Bar (Desktop) */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex items-center flex-1 max-w-md mx-8 relative"
          >
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search handicrafts, bamboo, silk, pottery, artisans..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-stone-300 bg-stone-50/70 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-terracotta-500 focus:bg-white focus:border-transparent transition-all"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
            </div>
          </form>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium text-stone-700">
            <Link
              to="/products"
              className={`hover:text-terracotta-600 transition-colors ${
                isActive('/products') ? 'text-terracotta-600 font-semibold' : ''
              }`}
            >
              Explore Handicrafts
            </Link>
            <Link
              to="/artisans"
              className={`hover:text-terracotta-600 transition-colors ${
                isActive('/artisans') ? 'text-terracotta-600 font-semibold' : ''
              }`}
            >
              Meet Artisans
            </Link>
            <Link
              to="/explore-map"
              className={`hover:text-terracotta-600 transition-colors flex items-center ${
                isActive('/explore-map') ? 'text-terracotta-600 font-semibold' : ''
              }`}
            >
              <span>Explore Map</span>
              <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200">
                GIS
              </span>
            </Link>
            <Link
              to="/stories"
              className={`hover:text-terracotta-600 transition-colors ${
                isActive('/stories') ? 'text-terracotta-600 font-semibold' : ''
              }`}
            >
              Heritage Stories
            </Link>
            <Link
              to="/about"
              className={`hover:text-terracotta-600 transition-colors ${
                isActive('/about') ? 'text-terracotta-600 font-semibold' : ''
              }`}
            >
              About
            </Link>
          </nav>

          {/* Action Icons: Wishlist, Cart & User Menu */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            
            {/* Wishlist Icon */}
            <Link
              to="/wishlist"
              className="relative p-2 text-stone-600 hover:text-terracotta-600 transition-colors rounded-full hover:bg-parchment-100"
              title="My Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-terracotta-600 text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Cart Icon */}
            <Link
              to="/cart"
              className="relative p-2 text-stone-600 hover:text-terracotta-600 transition-colors rounded-full hover:bg-parchment-100"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-forest-700 text-[10px] font-bold text-white flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Account / Dropdown */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-2 pl-2 pr-3 py-1.5 rounded-full border border-stone-200 hover:border-terracotta-300 bg-parchment-50 text-stone-800 text-sm font-medium transition-all"
                >
                  <div className="w-7 h-7 rounded-full bg-terracotta-500 text-white flex items-center justify-center text-xs font-bold uppercase shadow-sm">
                    {user.name.charAt(0)}
                  </div>
                  <span className="hidden sm:inline max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-stone-200 py-2 z-50 animate-in fade-in slide-in-from-top-2"
                    onMouseLeave={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-stone-100">
                      <p className="text-xs text-stone-400 font-medium">Signed in as</p>
                      <p className="text-sm font-bold text-stone-900 truncate">{user.name}</p>
                      <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-terracotta-100 text-terracotta-800">
                        {user.role}
                      </span>
                    </div>

                    {isArtisan ? (
                      <Link
                        to="/artisan/dashboard"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center px-4 py-2.5 text-sm text-stone-700 hover:bg-parchment-100 hover:text-terracotta-600"
                      >
                        <Store className="w-4 h-4 mr-2.5 text-terracotta-500" />
                        Artisan Dashboard
                      </Link>
                    ) : isAdmin ? (
                      <Link
                        to="/admin/dashboard"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center px-4 py-2.5 text-sm text-stone-700 hover:bg-parchment-100 hover:text-terracotta-600"
                      >
                        <ShieldCheck className="w-4 h-4 mr-2.5 text-terracotta-500" />
                        Admin Dashboard
                      </Link>
                    ) : (
                      <Link
                        to="/dashboard"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center px-4 py-2.5 text-sm text-stone-700 hover:bg-parchment-100 hover:text-terracotta-600"
                      >
                        <LayoutDashboard className="w-4 h-4 mr-2.5 text-terracotta-500" />
                        My Orders & Profile
                      </Link>
                    )}

                    <button
                      onClick={() => {
                        logout();
                        setUserDropdownOpen(false);
                        navigate('/');
                      }}
                      className="w-full flex items-center px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 text-left border-t border-stone-100 mt-1"
                    >
                      <LogOut className="w-4 h-4 mr-2.5" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-3.5 py-1.5 text-sm font-semibold text-stone-700 hover:text-terracotta-600 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-full text-sm font-semibold bg-terracotta-600 text-white hover:bg-terracotta-700 shadow-sm hover:shadow transition-all"
                >
                  Join
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-stone-600 hover:text-stone-900 rounded-lg hover:bg-stone-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-stone-200 py-4 space-y-3 animate-in fade-in">
            <form onSubmit={handleSearchSubmit} className="relative mb-3">
              <input
                type="text"
                placeholder="Search handicrafts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-stone-300 bg-stone-50 text-sm"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            </form>

            <Link
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-stone-800 hover:bg-parchment-100"
            >
              Explore Handicrafts
            </Link>
            <Link
              to="/artisans"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-stone-800 hover:bg-parchment-100"
            >
              Meet Artisans
            </Link>
            <Link
              to="/explore-map"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-lg text-base font-medium text-stone-800 hover:bg-parchment-100"
            >
              <span>Explore Map</span>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">
                GIS
              </span>
            </Link>
            <Link
              to="/stories"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-stone-800 hover:bg-parchment-100"
            >
              Heritage Stories
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-stone-800 hover:bg-parchment-100"
            >
              About
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;

// ============================================================================
// Footer Component
// Indian handicraft preservation pledge and quick navigation
// ============================================================================

import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Heart, MapPin, Sparkles } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-10 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-stone-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-3">
              <span className="p-2 rounded-xl bg-terracotta-600 text-white shadow-md">
                <Compass className="w-5 h-5" />
              </span>
              <span className="font-serif text-xl font-bold tracking-tight text-white">
                Local Artisan <span className="text-terracotta-400">Handicraft & Market</span>
              </span>
            </Link>
            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
              Empowering traditional Indian artisans, handloom weavers, potters, and folk artists by directly connecting them with conscious patrons worldwide.
            </p>
            <div className="flex items-center space-x-2 text-xs text-saffron-300 bg-stone-800/80 px-3 py-1.5 rounded-lg border border-stone-700 w-fit">
              <Sparkles className="w-3.5 h-3.5" />
              <span>100% Authentic Handcrafted Heritage</span>
            </div>
          </div>

          {/* Handicraft Categories */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase mb-4 font-serif">
              Craft Traditions
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li><Link to="/products?category=Bamboo+%26+Cane+Crafts" className="hover:text-terracotta-400 transition-colors">Bamboo & Cane</Link></li>
              <li><Link to="/products?category=Pottery+%26+Terracotta" className="hover:text-terracotta-400 transition-colors">Terracotta Pottery</Link></li>
              <li><Link to="/products?category=Handloom+%26+Textiles" className="hover:text-terracotta-400 transition-colors">Handloom Silk & Ikat</Link></li>
              <li><Link to="/products?category=Wooden+Crafts+%26+Toys" className="hover:text-terracotta-400 transition-colors">Channapatna Woodcraft</Link></li>
              <li><Link to="/products?category=Traditional+Paintings" className="hover:text-terracotta-400 transition-colors">Mithila & Folk Art</Link></li>
              <li><Link to="/products?category=Metal+Inlay+%26+Bidriware" className="hover:text-terracotta-400 transition-colors">Bidriware Silver Inlay</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase mb-4 font-serif">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li><Link to="/products" className="hover:text-terracotta-400 transition-colors">All Handicrafts</Link></li>
              <li><Link to="/artisans" className="hover:text-terracotta-400 transition-colors">Artisan Directory</Link></li>
              <li><Link to="/stories" className="hover:text-terracotta-400 transition-colors">Cultural Craft Stories</Link></li>
              <li><Link to="/about" className="hover:text-terracotta-400 transition-colors">Our Mission</Link></li>
              <li><Link to="/register" className="hover:text-terracotta-400 transition-colors">Register as Artisan</Link></li>
            </ul>
          </div>

          {/* Artisan Hubs */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase mb-4 font-serif">
              Regional Clusters
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1.5 text-terracotta-500" /> Kumta, Karnataka</li>
              <li className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1.5 text-terracotta-500" /> Madhubani, Bihar</li>
              <li className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1.5 text-terracotta-500" /> Bankura, West Bengal</li>
              <li className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1.5 text-terracotta-500" /> Bidar, Karnataka</li>
              <li className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1.5 text-terracotta-500" /> Jaipur, Rajasthan</li>
              <li className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1.5 text-terracotta-500" /> Pochampally, Telangana</li>
            </ul>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} Local Artisan Handicraft & Market. Engineering Mini-Project.</p>
          <p className="flex items-center">
            Handcrafted with <Heart className="w-3.5 h-3.5 text-terracotta-500 mx-1 fill-terracotta-500" /> for Indian Heritage Preservation
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

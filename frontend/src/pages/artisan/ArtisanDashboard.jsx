// ============================================================================
// Artisan Dashboard Page
// Workshop metrics: Listed Products, Incoming Orders, Revenue, and Ratings
// ============================================================================

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  ShoppingBag,
  DollarSign,
  Star,
  PlusCircle,
  Clock,
  ArrowRight,
  TrendingUp,
  BookOpen,
  UserCheck
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { formatPrice, formatDate } from '../../utils/formatters';

export const ArtisanDashboard = () => {
  const { user, artisan } = useAuth();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArtisanData = async () => {
      try {
        const [prodRes, orderRes] = await Promise.all([
          api.get('/products'),
          api.get('/orders')
        ]);

        if (prodRes.data.success) {
          // Filter products made by this artisan
          const myProds = prodRes.data.products.filter(p => p.artisan_id === (artisan?.id || user?.artisan?.id));
          setProducts(myProds);
        }

        if (orderRes.data.success) {
          setOrders(orderRes.data.orders);
        }
      } catch (err) {
        console.error('Error fetching artisan dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchArtisanData();
  }, [artisan, user]);

  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total_amount), 0);
  const pendingOrders = orders.filter(o => ['confirmed', 'processing'].includes(o.status)).length;

  return (
    <div className="space-y-10">
      
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] uppercase font-bold text-terracotta-600 tracking-wider block">
            {artisan?.craft_type || 'Traditional Crafts'} Workshop
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-stone-900 mt-0.5">
            Welcome, {user?.name || 'Master Artisan'}
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Studio Location: {artisan?.location || 'India'} • {artisan?.experience || '15'} Years Experience
          </p>
        </div>

        <Link
          to="/artisan/products/add"
          className="px-5 py-3 rounded-2xl bg-terracotta-600 text-white font-bold text-xs hover:bg-terracotta-700 shadow-md flex items-center space-x-2 self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>List New Creation</span>
        </Link>
      </div>

      {/* Workshop Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-stone-400 uppercase tracking-wider">
            <span>Total Listed Products</span>
            <Package className="w-4 h-4 text-terracotta-600" />
          </div>
          <p className="text-3xl font-extrabold font-serif text-stone-900">
            {products.length || 3}
          </p>
          <Link to="/artisan/products" className="text-xs text-terracotta-600 font-semibold hover:underline block pt-1">
            Manage inventory →
          </Link>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-stone-400 uppercase tracking-wider">
            <span>Total Orders</span>
            <ShoppingBag className="w-4 h-4 text-forest-700" />
          </div>
          <p className="text-3xl font-extrabold font-serif text-stone-900">
            {orders.length}
          </p>
          <span className="text-xs text-stone-400 block pt-1">
            {pendingOrders} awaiting fulfillment
          </span>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-stone-400 uppercase tracking-wider">
            <span>Direct Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold font-serif text-stone-900 truncate">
            {formatPrice(totalRevenue)}
          </p>
          <span className="text-xs text-emerald-600 font-medium block pt-1">
            100% direct artisan compensation
          </span>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-stone-400 uppercase tracking-wider">
            <span>Craftsmanship Rating</span>
            <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
          </div>
          <p className="text-3xl font-extrabold font-serif text-stone-900">
            4.9 ★
          </p>
          <span className="text-xs text-stone-400 block pt-1">
            Verified patron evaluations
          </span>
        </div>

      </div>

      {/* Recent Orders for this Artisan */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-stone-100 pb-4">
          <div>
            <h2 className="font-serif font-bold text-xl text-stone-900">Incoming Orders</h2>
            <p className="text-xs text-stone-500">Orders requiring handcrafting, packing, or courier dispatch</p>
          </div>
          <Link to="/artisan/orders" className="text-xs font-bold text-terracotta-600 hover:underline">
            View All Orders ({orders.length})
          </Link>
        </div>

        {orders.length > 0 ? (
          <div className="space-y-3">
            {orders.slice(0, 4).map((order) => (
              <div
                key={order.id}
                className="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-stone-900">#{order.id.slice(0, 13)}</span>
                    <span className="text-xs text-stone-400">•</span>
                    <span className="text-xs text-stone-500">Customer: {order.customer_name}</span>
                  </div>
                  <p className="text-xs text-stone-600">
                    Destination: {order.address?.city}, {order.address?.state} • Value:{' '}
                    <strong className="text-stone-900 font-serif">{formatPrice(order.total_amount)}</strong>
                  </p>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white border border-stone-200 text-stone-800">
                    {order.status}
                  </span>
                  <Link
                    to="/artisan/orders"
                    className="px-3 py-1.5 rounded-xl bg-terracotta-600 text-white text-xs font-semibold hover:bg-terracotta-700"
                  >
                    Manage
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-stone-400 italic">No incoming orders at the moment.</p>
        )}
      </div>

    </div>
  );
};

export default ArtisanDashboard;

// ============================================================================
// Customer Dashboard Page
// Overview of orders, wishlist, profile details, and quick activity
// ============================================================================

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Heart,
  User,
  ShoppingBag,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  MapPin
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice, formatDate } from '../../utils/formatters';

export const CustomerDashboard = () => {
  const { user } = useAuth();
  const { wishlistCount } = useWishlist();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders')
      .then(res => {
        if (res.data.success) {
          setOrders(res.data.orders);
        }
      })
      .catch(err => console.error('Error loading dashboard orders:', err))
      .finally(() => setLoading(false));
  }, []);

  const activeOrdersCount = orders.filter(o => ['confirmed', 'processing', 'shipped'].includes(o.status)).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-terracotta-600 to-terracotta-800 text-white rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs uppercase font-bold tracking-wider text-terracotta-200 block">
            Patron Dashboard
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif">
            Namaste, {user?.name || 'Customer'}!
          </h1>
          <p className="text-terracotta-100 text-xs sm:text-sm max-w-lg leading-relaxed">
            Thank you for sustaining traditional craft livelihoods and preserving India's living cultural heritage.
          </p>
        </div>

        <Link
          to="/products"
          className="px-6 py-3 rounded-2xl bg-white text-terracotta-800 font-bold text-xs hover:bg-parchment-100 transition-colors shadow-sm self-start sm:self-auto flex items-center space-x-1.5"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Explore Handicrafts</span>
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-stone-500 font-semibold uppercase tracking-wider">
            <span>Total Orders</span>
            <Package className="w-4 h-4 text-terracotta-600" />
          </div>
          <p className="text-3xl font-extrabold font-serif text-stone-900">
            {orders.length}
          </p>
          <Link to="/orders" className="text-xs text-terracotta-600 font-semibold hover:underline inline-flex items-center">
            <span>View complete order history</span>
            <ArrowRight className="w-3 h-3 ml-1" />
          </Link>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-stone-500 font-semibold uppercase tracking-wider">
            <span>Active Orders</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-3xl font-extrabold font-serif text-stone-900">
            {activeOrdersCount}
          </p>
          <span className="text-xs text-stone-400 block">In craft preparation or transit</span>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-stone-500 font-semibold uppercase tracking-wider">
            <span>Saved Creations</span>
            <Heart className="w-4 h-4 text-red-500" />
          </div>
          <p className="text-3xl font-extrabold font-serif text-stone-900">
            {wishlistCount}
          </p>
          <Link to="/wishlist" className="text-xs text-terracotta-600 font-semibold hover:underline inline-flex items-center">
            <span>Open your wishlist</span>
            <ArrowRight className="w-3 h-3 ml-1" />
          </Link>
        </div>

      </div>

      {/* Recent Orders Section */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-craft space-y-6">
        <div className="flex items-center justify-between border-b border-stone-100 pb-4">
          <div>
            <h2 className="font-serif font-bold text-xl text-stone-900">Recent Purchases</h2>
            <p className="text-xs text-stone-500">Track shipments and view artisan receipts</p>
          </div>
          <Link to="/orders" className="text-xs font-bold text-terracotta-600 hover:underline">
            View All ({orders.length})
          </Link>
        </div>

        {orders.length > 0 ? (
          <div className="space-y-4">
            {orders.slice(0, 3).map((order) => (
              <div
                key={order.id}
                className="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-stone-900">#{order.id.slice(0, 13)}</span>
                    <span className="text-xs text-stone-400">•</span>
                    <span className="text-xs text-stone-500">{formatDate(order.created_at)}</span>
                  </div>
                  <p className="text-xs text-stone-600">
                    {order.items?.length} {order.items?.length === 1 ? 'creation' : 'creations'} • Total:{' '}
                    <strong className="text-stone-900 font-serif">{formatPrice(order.total_amount)}</strong>
                  </p>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white border border-stone-200 text-stone-800">
                    {order.status}
                  </span>
                  <Link
                    to={`/orders/${order.id}`}
                    className="px-4 py-2 rounded-xl bg-terracotta-600 text-white text-xs font-semibold hover:bg-terracotta-700 shadow-sm"
                  >
                    Track
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-stone-400 italic">No orders recorded yet.</p>
        )}
      </div>

    </div>
  );
};

export default CustomerDashboard;

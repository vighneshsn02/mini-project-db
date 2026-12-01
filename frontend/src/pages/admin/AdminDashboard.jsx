// ============================================================================
// Admin Dashboard Page
// Platform KPI metrics: users, artisans, orders, revenue, and quick moderation
// ============================================================================

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Store,
  Package,
  ShoppingBag,
  DollarSign,
  CheckCircle,
  AlertCircle,
  Clock,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import api from '../../services/api';
import { formatPrice, formatDate } from '../../utils/formatters';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats')
      .then(res => {
        if (res.data.success) {
          setStats(res.data.stats);
        }
      })
      .catch(err => console.error('Error fetching admin stats:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-12 text-center text-xs text-stone-500">Loading platform statistics...</div>;
  }

  return (
    <div className="space-y-10">
      
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] uppercase font-bold text-forest-700 tracking-wider block">
            System Administration
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-stone-900 mt-0.5">
            Artisan Market Platform Console
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Real-time ecosystem diagnostics, user directories, and artisan verification workflows
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <Link
            to="/admin/artisans"
            className="px-4 py-2.5 rounded-2xl bg-forest-700 text-white font-bold text-xs hover:bg-forest-800 shadow-sm flex items-center space-x-1.5"
          >
            <CheckCircle className="w-4 h-4" />
            <span>Review KYC ({stats?.pendingArtisans || 0})</span>
          </Link>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-stone-400 uppercase tracking-wider">
            <span>Total Registered Users</span>
            <Users className="w-4 h-4 text-forest-700" />
          </div>
          <p className="text-3xl font-extrabold font-serif text-stone-900">
            {stats?.totalUsers || 13}
          </p>
          <Link to="/admin/users" className="text-xs text-forest-700 font-semibold hover:underline block pt-1">
            View user directory →
          </Link>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-stone-400 uppercase tracking-wider">
            <span>Master Artisans</span>
            <Store className="w-4 h-4 text-terracotta-600" />
          </div>
          <p className="text-3xl font-extrabold font-serif text-stone-900">
            {stats?.totalArtisans || 10}
          </p>
          <span className="text-xs text-stone-400 block pt-1">
            {stats?.pendingArtisans || 0} pending verification
          </span>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-stone-400 uppercase tracking-wider">
            <span>Handmade Creations</span>
            <Package className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-3xl font-extrabold font-serif text-stone-900">
            {stats?.totalProducts || 30}
          </p>
          <Link to="/admin/products" className="text-xs text-amber-700 font-semibold hover:underline block pt-1">
            Moderation catalog →
          </Link>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-stone-400 uppercase tracking-wider">
            <span>Total Orders Placed</span>
            <ShoppingBag className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-3xl font-extrabold font-serif text-stone-900">
            {stats?.totalOrders || 5}
          </p>
          <span className="text-xs text-stone-400 block pt-1">
            Simulated checkout active
          </span>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-stone-400 uppercase tracking-wider">
            <span>Artisan Gross Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold font-serif text-stone-900">
            {formatPrice(stats?.totalRevenue || 12000)}
          </p>
          <span className="text-xs text-emerald-600 font-medium block pt-1">
            Zero middleman commission
          </span>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-stone-400 uppercase tracking-wider">
            <span>KYC Verification Queue</span>
            <Clock className="w-4 h-4 text-terracotta-600" />
          </div>
          <p className="text-3xl font-extrabold font-serif text-stone-900">
            {stats?.pendingArtisans || 0}
          </p>
          <Link to="/admin/artisans" className="text-xs text-terracotta-600 font-semibold hover:underline block pt-1">
            Review submissions →
          </Link>
        </div>

      </div>

      {/* Recent Orders Overview */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-4">
        <h2 className="font-serif font-bold text-xl text-stone-900 border-b border-stone-100 pb-3">
          Recent Platform Transactions
        </h2>

        {stats?.recentOrders?.length > 0 ? (
          <div className="space-y-3">
            {stats.recentOrders.map((o) => (
              <div key={o.id} className="p-3.5 rounded-2xl bg-stone-50 border border-stone-150 flex items-center justify-between text-xs">
                <div>
                  <span className="font-mono font-bold text-stone-900">#{o.id.slice(0, 13)}</span>
                  <span className="text-stone-400 ml-2">By {o.customer_name}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="font-serif font-bold">{formatPrice(o.total_amount)}</span>
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase bg-white border border-stone-200">
                    {o.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-stone-400">No orders logged.</p>
        )}
      </div>

    </div>
  );
};

export default AdminDashboard;

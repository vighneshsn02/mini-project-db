// ============================================================================
// Customer Orders Page
// Historical orders, lifecycle status tags, item snapshots & tracking links
// ============================================================================

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Calendar,
  Clock,
  ArrowRight,
  ShoppingBag,
  CheckCircle2,
  Truck,
  RotateCcw
} from 'lucide-react';
import api from '../../services/api';
import { formatPrice, formatDate } from '../../utils/formatters';

export const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders')
      .then(res => {
        if (res.data.success) {
          setOrders(res.data.orders);
        }
      })
      .catch(err => console.error('Error fetching orders:', err))
      .finally(() => setLoading(false));
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'shipped':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'processing':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'confirmed':
        return 'bg-terracotta-50 text-terracotta-700 border-terracotta-200';
      case 'cancelled':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-stone-100 text-stone-700 border-stone-200';
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="w-12 h-12 border-4 border-terracotta-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-stone-500 text-sm">Loading your orders...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-parchment-200 text-terracotta-600 flex items-center justify-center mx-auto shadow-inner">
          <Package className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold font-serif text-stone-900">No Orders Yet</h1>
          <p className="text-stone-500 text-sm max-w-md mx-auto">
            You haven't placed any orders yet. Discover handmade artifacts from across India.
          </p>
        </div>
        <Link
          to="/products"
          className="inline-flex items-center px-8 py-3.5 rounded-2xl bg-terracotta-600 text-white font-semibold text-sm hover:bg-terracotta-700 shadow-md transition-all space-x-2"
        >
          <span>Explore Products</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="pb-6 border-b border-stone-200">
        <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600 block mb-1">
          Order Tracking
        </span>
        <h1 className="text-3xl font-bold font-serif text-stone-900">
          My Order History ({orders.length})
        </h1>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-3xl border border-stone-200 shadow-craft overflow-hidden p-6 sm:p-8 space-y-6"
          >
            {/* Top Bar: Order ID, Date & Status */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-3">
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-stone-400">Order ID: #{order.id.slice(0, 13)}</span>
                <div className="flex items-center text-xs text-stone-500 space-x-2">
                  <Calendar className="w-3.5 h-3.5 text-stone-400" />
                  <span>Placed on {formatDate(order.created_at)}</span>
                  <span>•</span>
                  <span>{order.payment_method}</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getStatusBadge(order.status)}`}>
                  {order.status}
                </span>

                <Link
                  to={`/orders/${order.id}`}
                  className="px-4 py-2 rounded-xl bg-terracotta-50 text-terracotta-700 text-xs font-bold hover:bg-terracotta-100 transition-colors flex items-center"
                >
                  <span>Track & Receipt</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>
            </div>

            {/* Middle: Items Thumbnail List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {order.items?.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3 bg-stone-50 p-3 rounded-2xl border border-stone-150">
                  <img
                    src={item.image_url || '/images/products/bamboo-basket.jpg'}
                    alt={item.name}
                    className="w-12 h-12 rounded-xl object-cover bg-stone-200 flex-shrink-0"
                  />
                  <div className="truncate">
                    <span className="font-bold text-xs text-stone-800 block truncate">{item.name}</span>
                    <span className="text-[11px] text-stone-500">Qty: {item.quantity} • {formatPrice(item.price)}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Bar: Total Amount & Shipping Destination */}
            <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-stone-600 gap-2">
              <div>
                <span>Delivering to: </span>
                <span className="font-semibold text-stone-900">
                  {order.address?.street}, {order.address?.city} ({order.address?.postal_code})
                </span>
              </div>
              <div>
                <span className="text-stone-400">Total Paid/Payable: </span>
                <span className="font-serif font-bold text-stone-900 text-base">
                  {formatPrice(order.total_amount)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Orders;

// ============================================================================
// Artisan Orders Page
// Incoming customer orders with lifecycle fulfillment status dropdowns
// ============================================================================

import React, { useEffect, useState } from 'react';
import { ShoppingBag, MapPin, Calendar, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import api from '../../services/api';
import { formatPrice, formatDate } from '../../utils/formatters';

export const ArtisanOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders');
      if (res.data.success) {
        setOrders(res.data.orders);
      }
    } catch (err) {
      console.error('Error fetching workshop orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusUpdate = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      const res = await api.put(`/orders/${orderId}/status`, { status: newStatus });
      if (res.data.success) {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
      }
    } catch (err) {
      console.error('Error updating order status:', err);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="pb-6 border-b border-stone-200">
        <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600 block mb-1">
          Workshop Operations
        </span>
        <h1 className="text-3xl font-bold font-serif text-stone-900">
          Incoming Customer Orders ({orders.length})
        </h1>
        <p className="text-stone-500 text-xs mt-1">
          Review purchase requests, update handcrafting progress, and mark packages as dispatched.
        </p>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 text-stone-500 uppercase tracking-wider font-semibold border-b border-stone-200">
              <tr>
                <th className="py-4 px-6">Order Details</th>
                <th className="py-4 px-6">Customer & Destination</th>
                <th className="py-4 px-6">Items Ordered</th>
                <th className="py-4 px-6">Order Value</th>
                <th className="py-4 px-6">Fulfillment Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-stone-700">
              {orders.length > 0 ? (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-stone-50/60 transition-colors">
                    <td className="py-4 px-6 space-y-1">
                      <span className="font-mono font-bold text-stone-900 block">#{order.id.slice(0, 13)}</span>
                      <span className="text-[11px] text-stone-400 block">{formatDate(order.created_at)}</span>
                      <span className="text-[10px] uppercase font-bold text-terracotta-600 block">{order.payment_method}</span>
                    </td>

                    <td className="py-4 px-6 space-y-1">
                      <span className="font-bold text-stone-900 block">{order.customer_name}</span>
                      <span className="text-stone-500 flex items-center text-[11px]">
                        <MapPin className="w-3 h-3 mr-1 text-stone-400 flex-shrink-0" />
                        {order.address?.city}, {order.address?.state}
                      </span>
                      <span className="text-[11px] text-stone-400 block">{order.address?.phone}</span>
                    </td>

                    <td className="py-4 px-6 space-y-1">
                      {order.items?.map((item, i) => (
                        <div key={i} className="text-[11px] text-stone-800">
                          <strong>{item.quantity}x</strong> {item.name}
                        </div>
                      ))}
                    </td>

                    <td className="py-4 px-6 font-serif font-bold text-stone-900 text-sm">
                      {formatPrice(order.total_amount)}
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-4 px-6">
                      <select
                        disabled={updatingId === order.id}
                        value={order.status}
                        onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                        className="px-3 py-1.5 rounded-xl border border-stone-300 bg-white font-semibold text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                      >
                        <option value="confirmed">Confirmed</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-stone-400">
                    No customer orders received yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default ArtisanOrders;

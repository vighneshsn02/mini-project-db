// ============================================================================
// Order Details & Tracking Page
// 5-stage visual progress stepper, itemized invoice receipt, delivery destination
// ============================================================================

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle,
  Clock,
  Truck,
  PackageCheck,
  XCircle,
  MapPin,
  Calendar,
  ArrowLeft,
  Printer,
  ShieldCheck,
  Phone
} from 'lucide-react';
import api from '../../services/api';
import { formatPrice, formatDate } from '../../utils/formatters';

export const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    api.get(`/orders/${id}`)
      .then(res => {
        if (res.data.success) {
          setOrder(res.data.order);
        }
      })
      .catch(err => console.error('Error fetching order details:', err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="w-12 h-12 border-4 border-terracotta-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-stone-500 text-sm">Retrieving order details...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold font-serif text-stone-900">Order Not Found</h2>
        <Link to="/orders" className="inline-block px-6 py-2.5 rounded-full bg-terracotta-600 text-white text-xs font-semibold">
          Back to Orders
        </Link>
      </div>
    );
  }

  const steps = [
    { key: 'confirmed', label: 'Order Confirmed', icon: CheckCircle, desc: 'Received & artisan notified' },
    { key: 'processing', label: 'Handcrafting & Packing', icon: Clock, desc: 'Artisan workshop preparation' },
    { key: 'shipped', label: 'Shipped via Courier', icon: Truck, desc: 'Dispatched for doorstep delivery' },
    { key: 'delivered', label: 'Delivered', icon: PackageCheck, desc: 'Arrived at your destination' }
  ];

  const getStepIndex = (status) => {
    switch (status) {
      case 'confirmed': return 0;
      case 'processing': return 1;
      case 'shipped': return 2;
      case 'delivered': return 3;
      default: return 0;
    }
  };

  const currentStep = getStepIndex(order.status);
  const isCancelled = order.status === 'cancelled';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Back Link & Actions Header */}
      <div className="flex items-center justify-between">
        <Link
          to="/orders"
          className="inline-flex items-center text-xs font-semibold text-stone-500 hover:text-terracotta-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          Back to All Orders
        </Link>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center text-xs font-semibold text-stone-600 hover:text-stone-900 px-3 py-1.5 rounded-xl border border-stone-200 bg-white shadow-xs"
        >
          <Printer className="w-3.5 h-3.5 mr-1.5" />
          Print Receipt
        </button>
      </div>

      {/* Main Order Confirmation Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-craft space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
          <div>
            <span className="text-[11px] font-mono text-stone-400">Order ID: #{order.id}</span>
            <h1 className="text-2xl font-bold font-serif text-stone-900 mt-0.5">
              Order Receipt & Tracking
            </h1>
          </div>
          <div className="text-right">
            <span className="text-xs text-stone-400 block">Total Amount</span>
            <span className="text-2xl font-extrabold font-serif text-stone-900">
              {formatPrice(order.total_amount)}
            </span>
          </div>
        </div>

        {/* 5-Stage Visual Progress Stepper */}
        {!isCancelled ? (
          <div className="pt-4 pb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-6">
              Dispatch Progress
            </h3>

            <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-2">
              {/* Connecting background line (Desktop) */}
              <div className="hidden sm:block absolute top-1/2 left-6 right-6 -translate-y-1/2 h-1 bg-stone-200 -z-0" />

              {steps.map((step, idx) => {
                const isPassed = idx <= currentStep;
                const isCurrent = idx === currentStep;
                const IconComponent = step.icon;

                return (
                  <div key={step.key} className="relative z-10 flex sm:flex-col items-center sm:text-center space-x-3 sm:space-x-0 w-full sm:w-auto">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                        isPassed
                          ? 'bg-terracotta-600 text-white shadow-md'
                          : 'bg-white border-2 border-stone-200 text-stone-400'
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <div className="sm:mt-3">
                      <p className={`text-xs font-bold ${isCurrent ? 'text-terracotta-700' : 'text-stone-800'}`}>
                        {step.label}
                      </p>
                      <p className="text-[11px] text-stone-400 hidden sm:block max-w-[120px]">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-red-50 text-red-700 flex items-center space-x-2 text-xs font-semibold">
            <XCircle className="w-5 h-5 flex-shrink-0" />
            <span>This order was cancelled. Please contact customer support if this was unintended.</span>
          </div>
        )}
      </div>

      {/* Itemized Receipt Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
        <h2 className="font-serif font-bold text-lg text-stone-900 border-b border-stone-100 pb-3">
          Itemized Handicrafts
        </h2>

        <div className="space-y-4">
          {order.items?.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between text-xs sm:text-sm py-2 border-b border-stone-50 last:border-b-0">
              <div className="flex items-center space-x-3.5">
                <img
                  src={item.image_url || '/images/products/bamboo-basket.jpg'}
                  alt={item.name}
                  className="w-14 h-14 rounded-2xl object-cover bg-stone-100 flex-shrink-0"
                />
                <div>
                  <span className="font-bold text-stone-900 block">{item.name}</span>
                  <span className="text-stone-400 text-xs">Quantity: {item.quantity}</span>
                </div>
              </div>

              <div className="text-right">
                <span className="font-bold font-serif text-stone-900">
                  {formatPrice(item.price * item.quantity)}
                </span>
                <span className="text-[11px] text-stone-400 block">
                  {formatPrice(item.price)} each
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-stone-100 space-y-2 text-xs text-stone-600">
          <div className="flex items-center justify-between">
            <span>Payment Method:</span>
            <span className="font-semibold text-stone-900">{order.payment_method}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Payment Status:</span>
            <span className={`font-bold uppercase text-[10px] px-2 py-0.5 rounded-md ${
              order.payment_status === 'paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
            }`}>
              {order.payment_status}
            </span>
          </div>
          <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-base font-bold text-stone-900">
            <span className="font-serif">Total Amount:</span>
            <span className="font-serif text-terracotta-700">{formatPrice(order.total_amount)}</span>
          </div>
        </div>
      </div>

      {/* Destination & Support Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2 text-xs">
          <h3 className="font-serif font-bold text-stone-900 text-sm flex items-center">
            <MapPin className="w-4 h-4 text-terracotta-600 mr-1.5" />
            Shipping Address
          </h3>
          <p className="font-semibold text-stone-800">{order.address?.recipient_name || order.customer_name}</p>
          <p className="text-stone-600">{order.address?.street}</p>
          <p className="text-stone-600">{order.address?.city}, {order.address?.state} - {order.address?.postal_code}</p>
          <p className="text-stone-600 flex items-center pt-1">
            <Phone className="w-3.5 h-3.5 mr-1 text-stone-400" />
            {order.address?.phone}
          </p>
        </div>

        <div className="bg-parchment-100 p-6 rounded-3xl border border-parchment-200 space-y-2 text-xs">
          <h3 className="font-serif font-bold text-stone-900 text-sm flex items-center">
            <ShieldCheck className="w-4 h-4 text-emerald-600 mr-1.5" />
            Artisanal Assurance
          </h3>
          <p className="text-stone-600 leading-relaxed">
            Your purchase directly empowers rural Indian artisans and preserves centuries of traditional craft techniques. For courier inquiries or packaging adjustments, contact our support guild.
          </p>
        </div>

      </div>

    </div>
  );
};

export default OrderDetails;

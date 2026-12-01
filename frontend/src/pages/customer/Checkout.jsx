// ============================================================================
// Checkout Page
// Shipping details, simulated payment / Cash on Delivery, and order placement
// ============================================================================

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  Truck,
  CreditCard,
  QrCode,
  Banknote,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  MapPin,
  Phone,
  User,
  ShoppingBag
} from 'lucide-react';
import api from '../../services/api';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { formatPrice } from '../../utils/formatters';

export const Checkout = () => {
  const { cart, cartSubtotal, shippingFee, cartTotal, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Address State
  const [name, setName] = useState(user?.name || 'Aditi Rao');
  const [phone, setPhone] = useState(user?.phone || '+91 9820011101');
  const [street, setStreet] = useState('42, 100ft Road, Indiranagar');
  const [city, setCity] = useState('Bengaluru');
  const [district, setDistrict] = useState('Bengaluru Urban');
  const [state, setState] = useState('Karnataka');
  const [postalCode, setPostalCode] = useState('560038');

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [upiId, setUpiId] = useState('aditi@oksbi');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold font-serif text-stone-900">Your Cart is Empty</h2>
        <p className="text-stone-500 text-sm">Add handcrafted artifacts to your basket before checking out.</p>
        <Link to="/products" className="inline-block px-6 py-2.5 rounded-full bg-terracotta-600 text-white text-xs font-semibold">
          Explore Products
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError(null);

    if (!isAuthenticated) {
      setError('Please sign in or use quick login to complete order dispatch.');
      return;
    }

    setLoading(true);

    const orderPayload = {
      items: cart.map(item => ({
        product_id: item.id,
        quantity: item.quantity,
        price: item.price
      })),
      address: {
        recipient_name: name,
        phone,
        street,
        city,
        district,
        state,
        postal_code: postalCode
      },
      payment_method: paymentMethod
    };

    try {
      const res = await api.post('/orders', orderPayload);
      if (res.data.success) {
        clearCart();
        const createdOrderId = res.data.order.id;
        navigate(`/orders/${createdOrderId}`);
      } else {
        setError(res.data.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error processing your order. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="pb-6 border-b border-stone-200">
        <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600 block mb-1">
          Finalize Purchase
        </span>
        <h1 className="text-3xl font-bold font-serif text-stone-900">
          Order Dispatch & Delivery
        </h1>
      </div>

      {!isAuthenticated && (
        <div className="p-4 rounded-2xl bg-saffron-50 border border-saffron-200 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs text-saffron-900 font-semibold">
            <AlertCircle className="w-4 h-4 text-saffron-600 flex-shrink-0" />
            <span>You are not signed in. Sign in for automated order tracking and status updates.</span>
          </div>
          <Link
            to="/login"
            className="px-4 py-1.5 rounded-xl bg-terracotta-600 text-white text-xs font-bold hover:bg-terracotta-700 shadow-sm"
          >
            Quick Sign In
          </Link>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left: Shipping & Payment Information */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Shipping Address Section */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
            <div className="flex items-center space-x-2 border-b border-stone-100 pb-4">
              <MapPin className="w-5 h-5 text-terracotta-600" />
              <h2 className="font-serif font-bold text-lg text-stone-900">
                1. Delivery Destination
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Recipient Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Contact Phone</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-stone-700 mb-1">Street Address, House/Apt No.</label>
                <input
                  type="text"
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">City / Town</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">District</label>
                <input
                  type="text"
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">State</label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Postal Code (PIN)</label>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Section */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
            <div className="flex items-center space-x-2 border-b border-stone-100 pb-4">
              <Banknote className="w-5 h-5 text-terracotta-600" />
              <h2 className="font-serif font-bold text-lg text-stone-900">
                2. Payment Method
              </h2>
            </div>

            <div className="space-y-3">
              {/* Cash on Delivery */}
              <label
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'Cash on Delivery'
                    ? 'border-terracotta-500 bg-terracotta-50/50'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="payment"
                    value="Cash on Delivery"
                    checked={paymentMethod === 'Cash on Delivery'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-terracotta-600 focus:ring-terracotta-500"
                  />
                  <div>
                    <span className="font-bold text-sm text-stone-900 block">Cash on Delivery (COD)</span>
                    <span className="text-xs text-stone-500">Pay safely upon physical delivery by courier to your doorstep.</span>
                  </div>
                </div>
                <Banknote className="w-5 h-5 text-stone-400" />
              </label>

              {/* Simulated UPI */}
              <label
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'Simulated UPI'
                    ? 'border-terracotta-500 bg-terracotta-50/50'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="payment"
                    value="Simulated UPI"
                    checked={paymentMethod === 'Simulated UPI'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-terracotta-600 focus:ring-terracotta-500"
                  />
                  <div>
                    <span className="font-bold text-sm text-stone-900 block">Instant UPI Simulation (GooglePay / PhonePe / Paytm)</span>
                    <span className="text-xs text-stone-500">Simulates real-time digital payment with instant order confirmation.</span>
                  </div>
                </div>
                <QrCode className="w-5 h-5 text-stone-400" />
              </label>
            </div>

            {paymentMethod === 'Simulated UPI' && (
              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-2 text-xs">
                <label className="block font-semibold text-stone-700">Enter Demo Virtual Payment Address (VPA)</label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="yourname@upi"
                  className="w-full p-2.5 rounded-xl border border-stone-300 bg-white"
                />
                <span className="text-[11px] text-stone-400 block">
                  Simulated sandbox: No real funds will be deducted from your account.
                </span>
              </div>
            )}
          </div>

        </div>

        {/* Right: Order Review & Placement */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-craft space-y-6">
          <h2 className="font-serif font-bold text-xl text-stone-900 border-b border-stone-100 pb-4">
            Items in Basket ({cart.length})
          </h2>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center space-x-3 text-xs">
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-12 h-12 rounded-xl object-cover bg-stone-100 flex-shrink-0"
                />
                <div className="flex-1 truncate">
                  <span className="font-bold text-stone-800 block truncate">{item.name}</span>
                  <span className="text-stone-400 text-[11px]">Qty: {item.quantity}</span>
                </div>
                <span className="font-serif font-bold text-stone-900">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-stone-100 space-y-2 text-xs text-stone-600">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-stone-900 font-serif">{formatPrice(cartSubtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Shipping Fee</span>
              <span className="font-semibold text-stone-900 font-serif">
                {shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}
              </span>
            </div>
            <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-base font-bold text-stone-900">
              <span className="font-serif">Total</span>
              <span className="text-xl font-serif text-terracotta-700">{formatPrice(cartTotal)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-terracotta-600 text-white font-bold text-sm hover:bg-terracotta-700 shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2"
          >
            {loading ? (
              <span>Notifying Artisan...</span>
            ) : (
              <>
                <span>Place Order ({formatPrice(cartTotal)})</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

      </form>

    </div>
  );
};

export default Checkout;

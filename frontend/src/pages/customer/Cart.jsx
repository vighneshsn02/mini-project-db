// ============================================================================
// Shopping Cart Page
// Quantity controls, stock validation, shipping progress bar & checkout CTA
// ============================================================================

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatters';

export const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartSubtotal,
    shippingFee,
    cartTotal
  } = useCart();

  const navigate = useNavigate();

  const freeShippingThreshold = 1500;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);
  const freeShippingProgress = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-parchment-200 text-terracotta-600 flex items-center justify-center mx-auto shadow-inner">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold font-serif text-stone-900">Your Basket is Empty</h1>
          <p className="text-stone-500 text-sm max-w-md mx-auto">
            You haven't selected any handmade artifacts yet. Discover traditional creations and support our master artisans.
          </p>
        </div>
        <Link
          to="/products"
          className="inline-flex items-center px-8 py-3.5 rounded-2xl bg-terracotta-600 text-white font-semibold text-sm hover:bg-terracotta-700 shadow-md transition-all space-x-2"
        >
          <span>Explore Handicrafts</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-200 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600 block mb-1">
            Conscious Shopping
          </span>
          <h1 className="text-3xl font-bold font-serif text-stone-900">
            Artisan Shopping Basket ({cartCount} {cartCount === 1 ? 'item' : 'items'})
          </h1>
        </div>

        <button
          onClick={clearCart}
          className="text-xs text-stone-400 hover:text-red-600 transition-colors flex items-center self-start sm:self-auto"
        >
          <Trash2 className="w-3.5 h-3.5 mr-1" />
          Clear All Items
        </button>
      </div>

      {/* Free Shipping Progress Indicator */}
      <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center font-semibold text-stone-800">
            <Truck className="w-4 h-4 text-terracotta-600 mr-1.5" />
            {remainingForFreeShipping === 0
              ? 'Congratulations! You unlocked Free Delivery nationwide.'
              : `Add ${formatPrice(remainingForFreeShipping)} more to qualify for Free Shipping.`}
          </span>
          <span className="font-bold text-stone-900">{Math.round(freeShippingProgress)}%</span>
        </div>
        <div className="w-full bg-stone-100 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-terracotta-500 to-terracotta-700 h-2 rounded-full transition-all duration-500"
            style={{ width: `${freeShippingProgress}%` }}
          />
        </div>
      </div>

      {/* Main Grid: Cart Items & Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left: Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-4 sm:p-6 border border-stone-200 shadow-sm flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
            >
              <img
                src={item.image_url}
                alt={item.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover bg-stone-100 flex-shrink-0"
              />

              <div className="flex-1 space-y-1 text-center sm:text-left">
                <span className="text-[11px] font-bold text-terracotta-600 uppercase tracking-wider block">
                  {item.craft_type || item.category_name}
                </span>
                <Link to={`/products/${item.id}`} className="font-serif font-bold text-base text-stone-900 hover:text-terracotta-600 line-clamp-1">
                  {item.name}
                </Link>
                <p className="text-xs text-stone-500">
                  By {item.artisan_name || 'Master Artisan'} • <span className="italic">{item.material}</span>
                </p>
                <p className="text-sm font-bold text-stone-900 font-serif pt-1">
                  {formatPrice(item.price)} each
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center space-x-3">
                <div className="flex items-center border border-stone-200 rounded-xl bg-parchment-50 p-1">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-1 text-stone-500 hover:text-stone-900 rounded-lg hover:bg-white"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 font-bold text-xs text-stone-800">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-1 text-stone-500 hover:text-stone-900 rounded-lg hover:bg-white"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="w-24 text-right">
                  <span className="text-sm font-bold text-stone-900 font-serif block">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-stone-400 hover:text-red-600 transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Order Summary Card */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-craft space-y-6">
          <h2 className="font-serif font-bold text-xl text-stone-900 border-b border-stone-100 pb-4">
            Order Summary
          </h2>

          <div className="space-y-3 text-xs sm:text-sm text-stone-600">
            <div className="flex items-center justify-between">
              <span>Items Subtotal</span>
              <span className="font-semibold text-stone-900 font-serif">{formatPrice(cartSubtotal)}</span>
            </div>

            <div className="flex items-center justify-between">
              <span>Artisanal Packaging & Courier</span>
              <span className="font-semibold text-stone-900 font-serif">
                {shippingFee === 0 ? (
                  <span className="text-forest-700 font-bold uppercase text-xs">Free</span>
                ) : (
                  formatPrice(shippingFee)
                )}
              </span>
            </div>

            <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-base font-bold text-stone-900">
              <span className="font-serif">Total Payable</span>
              <span className="text-xl font-serif text-terracotta-700">{formatPrice(cartTotal)}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="w-full py-4 rounded-2xl bg-terracotta-600 text-white font-bold text-sm hover:bg-terracotta-700 shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Guarantee Badges */}
          <div className="p-4 rounded-2xl bg-parchment-100/70 border border-stone-200 text-xs text-stone-600 space-y-2">
            <div className="flex items-center space-x-2 font-semibold text-stone-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Direct Artisan Compensation</span>
            </div>
            <p className="text-[11px] text-stone-500 leading-normal">
              100% of the item price goes directly toward sustaining the artisan workshop and family.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Cart;

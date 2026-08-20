import React, { useState } from 'react';
import { X, Star, ShoppingBag, Zap, ShieldCheck, Truck, RefreshCw, Check, Heart } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  isWishlisted
}) {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const baadMayAmount = Math.round((product.price * quantity) / 3);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div
        className="relative bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-100 text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column: Image Gallery */}
          <div className="space-y-4">
            <div className="w-full h-80 rounded-2xl overflow-hidden bg-slate-50 border border-slate-200/80 relative">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                onError={(e) => handleImageError(e, product.category, product.brand, product.id)}
                className="w-full h-full object-cover object-center"
              />
              {product.discount_percentage > 0 && (
                <span className="absolute top-3 left-3 text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-md" style={{ background: '#1e40af' }}>
                  {product.discount_percentage}% OFF
                </span>
              )}
            </div>

            {/* Guarantee Pills */}
            <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-semibold text-slate-600">
              <div className="bg-slate-50 p-2 rounded-xl border border-slate-100 flex flex-col items-center">
                <ShieldCheck className="w-4 h-4 text-emerald-600 mb-1" />
                <span>100% Authentic</span>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl border border-slate-100 flex flex-col items-center">
                <Truck className="w-4 h-4 mb-1" style={{ color: '#1d4ed8' }} />
                <span>Fast Delivery</span>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl border border-slate-100 flex flex-col items-center">
                <RefreshCw className="w-4 h-4 text-amber-500 mb-1" />
                <span>7-Day Return</span>
              </div>
            </div>
          </div>

          {/* Right Column: Product Specs & CTAs */}
          <div className="flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="bg-slate-100 text-slate-800 font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {product.brand}
                </span>
                <span className="text-slate-400 font-medium">SKU: {product.sku}</span>
              </div>

              <h2 className="text-xl font-black text-slate-900 leading-tight">
                {product.name}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400" />
                </div>
                <span className="text-sm font-bold text-slate-800">{product.rating}</span>
                <span className="text-xs text-slate-400">({product.review_count} verified customer reviews)</span>
              </div>

              {/* Pricing */}
              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-extrabold" style={{ color: '#1d4ed8' }}>
                  Rs. {(product.price * quantity).toLocaleString()}
                </span>
                {product.original_price > product.price && (
                  <span className="text-base text-slate-400 line-through">
                    Rs. {(product.original_price * quantity).toLocaleString()}
                  </span>
                )}
              </div>

              {/* BaadMay Installment breakdown box */}
              <div className="mt-3 bg-amber-50/80 border border-amber-200/80 p-3 rounded-2xl flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black text-xs shadow-sm">
                  3x
                </div>
                <div>
                  <span className="text-xs font-extrabold text-slate-900 block">
                    Pay in 3 Easy Monthly Installments
                  </span>
                  <span className="text-xs text-slate-600">
                    Only <strong style={{ color: '#1d4ed8' }}>Rs. {baadMayAmount.toLocaleString()} / month</strong> with BaadMay
                  </span>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mt-5 flex items-center gap-4">
                <span className="text-xs font-bold text-slate-700">Quantity:</span>
                <div className="flex items-center border border-slate-200 rounded-full p-1 bg-slate-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-full bg-white text-slate-800 font-bold hover:bg-slate-200 transition flex items-center justify-center shadow-sm"
                  >
                    -
                  </button>
                  <span className="px-4 font-bold text-sm text-slate-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-full bg-white text-slate-800 font-bold hover:bg-slate-200 transition flex items-center justify-center shadow-sm"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-4 border-t border-slate-100">
              <div className="grid grid-cols-5 gap-2">
                <button
                  onClick={handleAdd}
                  className={`col-span-4 py-3.5 px-6 rounded-2xl font-extrabold text-sm transition flex items-center justify-center gap-2 shadow-lg text-white ${added ? 'bg-emerald-600' : ''}`}
                  style={!added ? { background: 'linear-gradient(135deg, #0A1628 0%, #1e40af 60%, #3b82f6 100%)' } : {}}
                  onMouseEnter={e => { if (!added) e.currentTarget.style.background = 'linear-gradient(135deg, #050e1a 0%, #1e3a8a 60%, #1d4ed8 100%)'; }}
                  onMouseLeave={e => { if (!added) e.currentTarget.style.background = 'linear-gradient(135deg, #0A1628 0%, #1e40af 60%, #3b82f6 100%)'; }}
                >
                  {added ? (
                    <>
                      <Check className="w-5 h-5" /> Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" /> Add to Shopping Cart
                    </>
                  )}
                </button>

                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`col-span-1 rounded-2xl border flex items-center justify-center transition ${isWishlisted ? 'text-white border-transparent' : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'}`}
                  style={isWishlisted ? { background: '#1e40af', borderColor: '#1e40af' } : {}}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-white' : ''}`} />
                </button>
              </div>

              <button
                onClick={() => {
                  onAddToCart(product, quantity);
                  onBuyNow();
                }}
                className="w-full py-3.5 px-6 rounded-2xl bg-slate-950 hover:bg-slate-850 text-white font-extrabold text-sm transition shadow-lg flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 text-amber-400" /> Buy Now (Instant Checkout)
              </button>
            </div>
          </div>
        </div>

        {/* Tabbed Info */}
        <div className="mt-8 pt-6 border-t border-slate-100">
          <div className="flex gap-4 border-b border-slate-200 text-xs font-bold mb-4">
            <button
              onClick={() => setActiveTab('description')}
              className={`pb-2 border-b-2 transition ${activeTab === 'description' ? 'border-transparent text-slate-900' : 'border-transparent text-slate-500'}`}
              style={activeTab === 'description' ? { borderBottomColor: '#1e40af', color: '#1e40af' } : {}}
            >
              Description & Benefits
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              className={`pb-2 border-b-2 transition ${activeTab === 'shipping' ? 'border-transparent text-slate-900' : 'border-transparent text-slate-500'}`}
              style={activeTab === 'shipping' ? { borderBottomColor: '#1e40af', color: '#1e40af' } : {}}
            >
              Shipping & Authenticity
            </button>
          </div>

          {activeTab === 'description' && (
            <p className="text-xs text-slate-600 leading-relaxed">
              {product.description} Premium quality dermatologically tested formulation crafted for high-performance skincare and cosmetic results in Pakistan.
            </p>
          )}

          {activeTab === 'shipping' && (
            <p className="text-xs text-slate-600 leading-relaxed">
              Delivered directly across Pakistan in 2-4 business days via TCS Express / Leopards Courier. Free shipping on orders over Rs. 2,999. Cash on Delivery and BaadMay 3-Installments supported.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

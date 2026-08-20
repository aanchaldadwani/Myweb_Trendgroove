import React, { useState } from 'react';
import { Star, Heart, Eye, ShoppingBag, Check, Zap } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

export default function ProductCard({
  product,
  onAddToCart,
  onOpenQuickView,
  onToggleWishlist,
  isWishlisted
}) {
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const baadMayInstallment = Math.round(product.price / 3);

  return (
    <div
      onClick={() => onOpenQuickView(product)}
      className="group relative bg-white rounded-2xl p-3 flex flex-col justify-between transition-all duration-300 cursor-pointer"
      style={{ border: '1px solid #e2e8f0' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 12px 35px -8px rgba(30,64,175,0.18)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      {/* Top Image Container */}
      <div className="relative w-full h-52 rounded-xl overflow-hidden bg-slate-50 mb-3 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => handleImageError(e, product.category, product.brand, product.id)}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Badges Overlay */}
        <div className="absolute top-2 left-2 flex flex-col gap-1.5 z-10">
          {product.discount_percentage > 0 && (
            <span
              className="text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm uppercase tracking-wider"
              style={{ background: '#1e40af', border: '1px solid rgba(59,130,246,0.4)' }}
            >
              {product.discount_percentage}% OFF
            </span>
          )}
          {product.is_bestseller && (
            <span className="bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-sm uppercase tracking-wider">
              Bestseller
            </span>
          )}
          {product.category === 'K-Beauty' && (
            <span
              className="text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-sm uppercase tracking-wider"
              style={{ background: '#1d4ed8' }}
            >
              K-Beauty
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className="absolute top-2 right-2 p-2 rounded-full backdrop-blur-md transition z-10"
          style={isWishlisted
            ? { background: '#1e40af', color: 'white' }
            : { background: 'rgba(255,255,255,0.85)', color: '#64748b' }
          }
          onMouseEnter={e => { if (!isWishlisted) e.currentTarget.style.color = '#1e40af'; }}
          onMouseLeave={e => { if (!isWishlisted) e.currentTarget.style.color = '#64748b'; }}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
        </button>

        {/* Quick View Hover Button */}
        <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenQuickView(product);
            }}
            className="bg-white/95 text-slate-900 px-3.5 py-2 rounded-full text-xs font-bold shadow-lg transition flex items-center gap-1.5"
            onMouseEnter={e => { e.currentTarget.style.background = '#1e40af'; e.currentTarget.style.color = 'white'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.95)'; e.currentTarget.style.color = '#0f172a'; }}
          >
            <Eye className="w-3.5 h-3.5" /> Quick View
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="space-y-1.5 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & Category */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold mb-1">
            <span className="text-slate-600 bg-slate-100 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              {product.brand}
            </span>
            <span>SKU: {product.sku}</span>
          </div>

          {/* Title */}
          <h3 className="text-xs font-extrabold text-slate-900 line-clamp-2 transition leading-snug">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-1.5">
            <div className="flex items-center text-amber-400">
              <Star className="w-3 h-3 fill-amber-400" />
            </div>
            <span className="text-xs font-bold text-slate-800">{product.rating}</span>
            <span className="text-[10px] text-slate-400">({product.review_count})</span>
          </div>
        </div>

        {/* Pricing & Installment Section */}
        <div className="pt-2 border-t border-slate-100 mt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-extrabold font-sans" style={{ color: '#1d4ed8' }}>
              Rs. {product.price.toLocaleString()}
            </span>
            {product.original_price > product.price && (
              <span className="text-xs text-slate-400 line-through">
                Rs. {product.original_price.toLocaleString()}
              </span>
            )}
          </div>

          {/* BaadMay Installment tag */}
          <div className="mt-1 flex items-center gap-1 text-[10px] text-slate-500 font-medium bg-slate-50 px-2 py-1 rounded border border-slate-100">
            <Zap className="w-3 h-3 text-amber-500" />
            <span>Pay 3x <strong className="text-slate-900">Rs. {baadMayInstallment.toLocaleString()}</strong> with BaadMay</span>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAdd}
            className={`w-full mt-3 py-2.5 px-3 rounded-xl text-xs font-extrabold transition flex items-center justify-center gap-1.5 shadow-sm text-white ${added ? 'bg-emerald-600' : ''}`}
            style={!added ? {
              background: 'linear-gradient(135deg, #0A1628 0%, #1e40af 60%, #3b82f6 100%)',
              boxShadow: '0 4px 14px rgba(30,64,175,0.3)'
            } : {}}
            onMouseEnter={e => { if (!added) e.currentTarget.style.background = 'linear-gradient(135deg, #050e1a 0%, #1e3a8a 60%, #1d4ed8 100%)'; }}
            onMouseLeave={e => { if (!added) e.currentTarget.style.background = 'linear-gradient(135deg, #0A1628 0%, #1e40af 60%, #3b82f6 100%)'; }}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" /> Added to Cart!
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

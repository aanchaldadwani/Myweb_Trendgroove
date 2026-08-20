import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { Flame, Clock, Zap } from 'lucide-react';

export default function HotDealsSection({
  products,
  onAddToCart,
  onOpenQuickView,
  onToggleWishlist,
  wishlistIds
}) {
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 45, seconds: 22 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hotDeals = products.filter(p => p.is_hot_deal || p.discount_percentage >= 20).slice(0, 8);

  return (
    <section className="py-12 border-b relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #eef2ff 0%, #ffffff 50%, #eff6ff 100%)', borderColor: '#c7d2fe' }}>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Banner Title & Countdown Timer */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl mb-8 flex flex-col md:flex-row items-center justify-between gap-6" style={{ border: '1px solid #c7d2fe' }}>
          <div className="flex items-center gap-4">
            {/* Flame Icon — Sapphire */}
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg animate-bounce"
              style={{ background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)' }}
            >
              <Flame className="w-8 h-8 fill-white" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-widest block" style={{ color: '#1d4ed8' }}>
                ⚡ Flash Sale Deals
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Trending Deals &amp; Mega Discounts
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Save up to 40% OFF on high-demand original skincare &amp; cosmetics. Limited stock!
              </p>
            </div>
          </div>

          {/* Countdown Clock Box */}
          <div className="flex items-center gap-3 text-white p-4 rounded-2xl shadow-xl" style={{ background: '#0A1628' }}>
            <Clock className="w-5 h-5 animate-spin" style={{ color: '#60a5fa' }} />
            <span className="text-xs font-extrabold text-slate-300 uppercase tracking-wider hidden sm:inline">
              Ends In:
            </span>
            <div className="flex items-center gap-2 font-mono text-xl font-black">
              <div className="px-3 py-1.5 rounded-xl min-w-[44px] text-center" style={{ background: '#1e40af' }}>
                {String(timeLeft.hours).padStart(2, '0')}
                <span className="block text-[9px] font-sans font-normal text-white/80">HRS</span>
              </div>
              <span className="font-sans font-bold" style={{ color: '#60a5fa' }}>:</span>
              <div className="px-3 py-1.5 rounded-xl min-w-[44px] text-center" style={{ background: '#1e40af' }}>
                {String(timeLeft.minutes).padStart(2, '0')}
                <span className="block text-[9px] font-sans font-normal text-white/80">MIN</span>
              </div>
              <span className="font-sans font-bold" style={{ color: '#60a5fa' }}>:</span>
              <div className="px-3 py-1.5 rounded-xl min-w-[44px] text-center" style={{ background: '#1e40af' }}>
                {String(timeLeft.seconds).padStart(2, '0')}
                <span className="block text-[9px] font-sans font-normal text-white/80">SEC</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hot Deals Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {hotDeals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onOpenQuickView={onOpenQuickView}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlistIds.includes(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { Sparkles, ChevronRight } from 'lucide-react';

export default function KBeautySection({
  products,
  onAddToCart,
  onOpenQuickView,
  onToggleWishlist,
  wishlistIds,
  onViewAll
}) {
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', 'Snail Mucin Care', 'Heartleaf Soothing Toners', 'Korean Sunscreen SPF50+', 'Sheet Masks & Packs', 'Korean Serums & Essences'];

  const kBeautyProducts = products.filter(p => p.category === 'K-Beauty');

  const filtered = activeTab === 'All'
    ? kBeautyProducts
    : kBeautyProducts.filter(p => p.subcategory === activeTab);

  return (
    <section className="py-12 bg-gradient-to-br from-blue-50/40 via-white to-rose-50/30 border-b border-indigo-100">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-blue-600 uppercase bg-blue-50 px-3 py-1 rounded-full mb-2 border border-blue-200">
              <Sparkles className="w-3.5 h-3.5" /> K-Beauty
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Korean Beauty Favorites
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              Trending Cosrx, Anua, Beauty of Joseon & more — authentic K-Beauty delivered across Pakistan
            </p>
          </div>

          {/* Subcategory tabs */}
          <div className="flex flex-wrap gap-1.5">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition whitespace-nowrap ${activeTab === tab
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* K-Beauty Banner */}
        <div className="rounded-2xl overflow-hidden mb-8 relative h-36 sm:h-48 bg-gradient-to-r from-pink-900 to-slate-900 shadow-lg">
          <img
            src="./offline-images/8985a8df02a817cb0fdb.jpg"
            alt="K-Beauty Collection"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "./offline-images/3b467745d5a8df60145b.jpg";
            }}
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 flex items-center px-8 gap-6">
            <div className="text-white space-y-2">
              <p className="text-xs font-black text-blue-300 uppercase tracking-widest">✨ Trending Now in Pakistan</p>
              <h3 className="text-2xl sm:text-4xl font-black leading-tight">
                Authentic K-Beauty<br />Skincare & Serums
              </h3>
              <p className="text-xs text-white/70">Cosrx · Anua · Beauty of Joseon · Laneige</p>
            </div>
            <button
              onClick={() => onViewAll('K-Beauty')}
              className="ml-auto hidden sm:flex items-center gap-2 bg-white text-blue-700 font-extrabold text-xs px-5 py-2.5 rounded-full hover:bg-blue-50 transition shadow-lg whitespace-nowrap"
            >
              Shop All K-Beauty <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Product grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-sm">
            No K-Beauty products found in this subcategory.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filtered.slice(0, 8).map(product => (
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
        )}

        {/* View All CTA */}
        <div className="mt-8 text-center">
          <button
            onClick={() => onViewAll('K-Beauty')}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-extrabold text-xs uppercase tracking-wider transition shadow-md"
          >
            <Sparkles className="w-4 h-4" />
            Explore All K-Beauty ({kBeautyProducts.length} Products)
          </button>
        </div>
      </div>
    </section>
  );
}

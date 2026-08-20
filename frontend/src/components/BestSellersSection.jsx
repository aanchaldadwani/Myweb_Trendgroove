import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { Flame, Award, ChevronRight } from 'lucide-react';

export default function BestSellersSection({
  products,
  onAddToCart,
  onOpenQuickView,
  onToggleWishlist,
  wishlistIds,
  onViewAll
}) {
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', 'Skincare', 'Makeup & Nails', 'Hair Care', 'Fragrance'];

  const bestSellers = products.filter(p => p.is_bestseller);

  const filteredBestSellers = activeTab === 'All'
    ? bestSellers
    : bestSellers.filter(p => p.category.toLowerCase().includes(activeTab.toLowerCase()));

  return (
    <section className="py-12 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="inline-flex items-center gap-1 text-xs font-extrabold tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full uppercase mb-2">
              <Award className="w-3.5 h-3.5" /> Customer Favorites
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Best Sellers in Pakistan
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition whitespace-nowrap ${activeTab === tab
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredBestSellers.slice(0, 8).map((product) => (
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

        {/* View All Bestsellers CTA */}
        <div className="mt-10 text-center">
          <button
            onClick={() => onViewAll('Best Sellers')}
            className="inline-flex items-center gap-2 border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-8 py-3 rounded-full font-extrabold text-xs transition uppercase tracking-wider"
          >
            Explore All Best Sellers ({bestSellers.length}) <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

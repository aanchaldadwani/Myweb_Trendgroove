import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { Home, ChevronRight, ShieldCheck, Sparkles, SlidersHorizontal, X } from 'lucide-react';

const BRAND_IMAGES = {
  "CeraVe": "./offline-images/b53ab15481f497d931bb.jpg",
  "The Ordinary": "./offline-images/3d1c9350e82c5566b18e.jpg",
  "Cosrx": "./offline-images/767bac43778a018c9e65.jpg",
  "Beauty of Joseon": "./offline-images/c525479bbd17eb055129.png",
  "L'Oreal Paris": "./offline-images/15b4f1aeeaa7d4cd209e.png",
  "Maybelline New York": "./offline-images/944eb36a26d94b5d539e.webp",
  "Anua": "./offline-images/e0810c526bfce113b14c.jpg",
  "Nivea": "./offline-images/dacb9f527d5f2f33b463.png",
  "Garnier": "./offline-images/365973de459d2c9de7b4.jpg",
  "Laneige": "./offline-images/e4650e12f5a38d9124a3.jpg",
};

const BRAND_DETAILS = {
  "CeraVe": {
    tagline: "Dermatologist Developed Skincare",
    description: "Developed with dermatologists, CeraVe contains 3 essential ceramides (1, 3, 6-II) to restore and maintain skin's natural protective barrier.",
    badge: "Official Brand Partner",
    origin: "USA"
  },
  "The Ordinary": {
    tagline: "Clinical Formulations with Integrity",
    description: "The Ordinary offers effective, clinical skincare technologies at honest prices, focusing on ingredient purity and scientific efficacy.",
    badge: "Science Based",
    origin: "Canada"
  },
  "Cosrx": {
    tagline: "Expecting Tomorrow K-Beauty Care",
    description: "COSRX formulates highly concentrated active ingredients like Snail Mucin and BHA to soothe sensitive skin and resolve skin concerns.",
    badge: "K-Beauty Leader",
    origin: "South Korea"
  },
  "Beauty of Joseon": {
    tagline: "Korean Traditional Hanbang Beauty",
    description: "Beauty of Joseon reinterprets traditional Korean herbal medicine (Hanbang) with modern scientific formulations for radiant glass skin.",
    badge: "K-Beauty Hanbang",
    origin: "South Korea"
  },
  "L'Oreal Paris": {
    tagline: "World Leader in Beauty & Skincare",
    description: "L'Oreal Paris delivers luxury-grade, clinically tested serums, foundations, and hair treatments accessible to everyone across Pakistan.",
    badge: "Global Icon",
    origin: "France"
  },
  "Maybelline New York": {
    tagline: "Make It Happen Cosmetics",
    description: "Maybelline New York brings high-performance, long-wear foundations, concealers, and lipsticks inspired by NYC runway trends.",
    badge: "Top Makeup Brand",
    origin: "USA"
  },
  "Anua": {
    tagline: "Heartleaf Soothing Skincare",
    description: "Anua focuses on pure botanical ingredients, formulated with Heartleaf 77% extract to calm redness, soothe inflammation, and restore natural balance.",
    badge: "Viral K-Beauty",
    origin: "South Korea"
  },
  "Nivea": {
    tagline: "Over 100 Years of Skincare Heritage",
    description: "NIVEA provides trusted, deeply hydrating body care, iconic moisturizing cremes, and daily sun protection for the entire family.",
    badge: "Trusted Worldwide",
    origin: "Germany"
  },
  "Garnier": {
    tagline: "Natural Beauty & Vitamin C Radiance",
    description: "Garnier combines natural botanicals with active Vitamin C for bright, glowing skin, and all-in-one gentle micellar makeup removal.",
    badge: "Natural Glow",
    origin: "France"
  },
  "Laneige": {
    tagline: "Unmatched Moisture & Lip Sleeping Care",
    description: "LANEIGE is famous for its award-winning Berry Lip Sleeping Mask and Water Bank Blue Hyaluronic Acid moisturizers for deeply hydrated, bouncy skin.",
    badge: "K-Beauty Luxury",
    origin: "South Korea"
  }
};

export default function BrandPage({
  brandName,
  products = [],
  onAddToCart,
  onOpenQuickView,
  onToggleWishlist,
  wishlistIds = [],
  onNavigateHome,
  onSelectBrand
}) {
  const [sortOption, setSortOption] = useState('default');
  const [maxPrice, setMaxPrice] = useState(100000);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const details = BRAND_DETAILS[brandName] || {
    tagline: "Official Brand Store",
    description: `100% genuine ${brandName} beauty items distributed across Pakistan.`,
    badge: "Verified Brand",
    origin: "Imported"
  };

  const brandImg = BRAND_IMAGES[brandName] || './offline-images/05021180948dd57eea7f.jpg';

  // Products from this brand
  let brandProducts = products.filter(p => p?.brand?.toLowerCase() === brandName?.toLowerCase());

  // Available categories for this brand
  const brandCategories = Array.from(new Set(brandProducts.map(p => p.category).filter(Boolean)));

  if (selectedCategory !== 'All') {
    brandProducts = brandProducts.filter(p => p.category === selectedCategory);
  }

  brandProducts = brandProducts.filter(p => p.price <= maxPrice);

  if (sortOption === 'price_low') {
    brandProducts = [...brandProducts].sort((a, b) => a.price - b.price);
  } else if (sortOption === 'price_high') {
    brandProducts = [...brandProducts].sort((a, b) => b.price - a.price);
  } else if (sortOption === 'rating') {
    brandProducts = [...brandProducts].sort((a, b) => b.rating - a.rating);
  }

  const otherBrands = ["CeraVe", "The Ordinary", "Cosrx", "Beauty of Joseon", "L'Oreal Paris", "Maybelline New York", "Anua", "Laneige"].filter(b => b !== brandName);

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200 py-3 px-4 text-xs font-semibold text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <button onClick={onNavigateHome} className="hover:text-blue-600 flex items-center gap-1 transition">
            <Home className="w-3.5 h-3.5" /> Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <button onClick={() => onSelectBrand('AllBrandsDirectory')} className="hover:text-blue-600 transition">
            Brands
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <span className="text-slate-900 font-bold">{brandName}</span>
        </div>
      </div>

      {/* Dedicated Brand Hero Header */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white py-12 px-6 shadow-md mb-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 relative z-10">
          {/* Brand Visual Box */}
          <div className="w-48 h-36 rounded-2xl overflow-hidden bg-white p-2 shadow-2xl flex-shrink-0 border-2 border-white/20">
            <img
              src={brandImg}
              alt={brandName}
              className="w-full h-full object-cover rounded-xl"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = './offline-images/05021180948dd57eea7f.jpg';
              }}
            />
          </div>

          {/* Brand Info */}
          <div className="space-y-3 text-center md:text-left flex-1">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span className="bg-[#1d4ed8] text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5" /> {details.badge}
              </span>
              <span className="bg-white/10 backdrop-blur-md text-slate-200 text-xs font-bold px-3 py-1 rounded-full border border-white/20">
                🌐 Origin: {details.origin}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight drop-shadow-sm">
              {brandName} Official Store
            </h1>
            <p className="text-sm font-semibold text-blue-300">
              {details.tagline}
            </p>
            <p className="text-xs text-slate-300 max-w-2xl font-medium leading-relaxed">
              {details.description}
            </p>
            <div className="pt-1 flex items-center justify-center md:justify-start gap-4 text-xs font-bold">
              <span className="text-slate-300">
                Showing {brandProducts.length} authentic items in Pakistan
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Catalog Area */}
      <div className="max-w-7xl mx-auto px-4">
        {/* Controls */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full no-scrollbar">
            <span className="text-xs font-black text-slate-400 uppercase tracking-wider whitespace-nowrap">Category:</span>
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${selectedCategory === 'All'
                ? 'bg-[#1d4ed8] text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
            >
              All Categories
            </button>
            {brandCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${selectedCategory === cat
                  ? 'bg-[#1d4ed8] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Price & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 text-xs">
              <span className="font-bold text-slate-600">Max Price:</span>
              <input
                type="range"
                min="500"
                max="100000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-24 accent-blue-600 cursor-pointer"
              />
              <span className="font-black text-[#1d4ed8]">Rs. {maxPrice.toLocaleString()}</span>
            </div>

            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 text-xs">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="bg-transparent font-bold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="default">Sort by: Featured</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {brandProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
              <X className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-black text-slate-800">No items found for {brandName} with selected filters</h3>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setMaxPrice(10000);
                setSortOption('default');
              }}
              className="bg-[#1d4ed8] text-white font-black text-xs px-6 py-3 rounded-full shadow-md hover:bg-blue-700 transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
            {brandProducts.map((product) => (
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

        {/* Other Brands Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-4">
            Explore Other Official Brand Stores:
          </h3>
          <div className="flex flex-wrap gap-2">
            {otherBrands.map(b => (
              <button
                key={b}
                onClick={() => onSelectBrand(b)}
                className="px-4 py-2 rounded-xl bg-slate-50 hover:bg-indigo-50 hover:text-[#1d4ed8] border border-slate-200 text-xs font-bold text-slate-800 transition"
              >
                {b} Store ➔
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

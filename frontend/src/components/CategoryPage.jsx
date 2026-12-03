import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { ChevronRight, Home, SlidersHorizontal, Sparkles, X, Search, ShieldCheck } from 'lucide-react';

const CATEGORY_META = {
  "Skincare": {
    title: "Skincare",
    subtitle: "Dermatologist-Approved Cleansers, Serums, Moisturizers & Sunscreens",
    bannerImg: "./offline-images/a4d6510a98ebd933f90f.jpg",
    bgGradient: "from-sky-950 via-slate-900 to-indigo-950",
    subcategories: ["All", "Face Wash & Cleansers", "Serums & Treatments", "Moisturizers & Creams", "Sunscreen & Sun Protection", "Toners & Mists", "Lip Treatments", "Eye Care & Serums"]
  },
  "K-Beauty": {
    title: "K-Beauty",
    subtitle: "Authentic Cosrx, Anua, Beauty of Joseon & Laneige — Glass Skin Formula",
    bannerImg: "./offline-images/005425ad55d588dda8dc.jpg",
    bgGradient: "from-blue-950 via-pink-900 to-slate-950",
    subcategories: ["All", "Snail Mucin Care", "Heartleaf Soothing Toners", "Korean Sunscreen SPF50+", "Korean Serums & Essences", "K-Beauty Cleansing Oils", "Sheet Masks & Packs"]
  },
  "Makeup & Nails": {
    title: "Makeup & Nails",
    subtitle: "Flawless Foundations, Long-wear Lipsticks, Mascaras & Nail Care",
    bannerImg: "./offline-images/7cf0baf3ff0132710a7d.jpg",
    bgGradient: "from-purple-950 via-blue-950 to-slate-950",
    subcategories: ["All", "Foundations & BB Creams", "Concealers & Primers", "Lipsticks & Lip Tints", "Mascaras & Eyeliners", "Blushes & Highlighters", "Nail Care & Polish"]
  },
  "Hair Care": {
    title: "Hair Care",
    subtitle: "Nourishing Shampoos, Hydrating Conditioners, Hair Serums & Oils",
    bannerImg: "./offline-images/2a14023b2517d38cb78f.jpg",
    bgGradient: "from-amber-950 via-stone-900 to-slate-950",
    subcategories: ["All", "Shampoos", "Conditioners", "Hair Serums & Oils", "Hair Masks & Treatments"]
  },
  "Fragrance": {
    title: "Fragrance",
    subtitle: "Long-Lasting Eau De Parfum, Body Mists & Deodorants for Men & Women",
    bannerImg: "./offline-images/0a9e767a25376f8294b7.jpg",
    bgGradient: "from-purple-950 via-slate-900 to-amber-950",
    subcategories: ["All", "Perfumes & Eau De Parfum", "Body Mists", "Deodorants & Body Sprays"]
  },
  "Personal Care": {
    title: "Personal Care",
    subtitle: "Daily Hydrating Body Lotions, Shower Gels & Hand Care",
    bannerImg: "./offline-images/75a1f88d1e9764b54b4b.jpg",
    bgGradient: "from-emerald-950 via-teal-950 to-slate-950",
    subcategories: ["All", "Body Lotions", "Shower Gels & Washes", "Hand & Foot Care"]
  },
  "Men's Care": {
    title: "Men's Care",
    subtitle: "Deep Charcoal Face Wash, Beard Oils & Daily Moisturizers for Men",
    bannerImg: "./offline-images/26e3be28216b4e5af702.jpg",
    bgGradient: "from-slate-950 via-zinc-900 to-stone-950",
    subcategories: ["All", "Men's Face Wash", "Beard Care & Oils", "Men's Moisturizers"]
  }
};

const SUBCATEGORY_TO_PARENT = {
  "Face Wash & Cleansers": "Skincare",
  "Serums & Treatments": "Skincare",
  "Moisturizers & Creams": "Skincare",
  "Sunscreen & Sun Protection": "Skincare",
  "Toners & Mists": "Skincare",
  "Lip Treatments": "Skincare",
  "Eye Care & Serums": "Skincare",
  "Snail Mucin Care": "K-Beauty",
  "Heartleaf Soothing Toners": "K-Beauty",
  "Korean Sunscreen SPF50+": "K-Beauty",
  "Korean Serums & Essences": "K-Beauty",
  "K-Beauty Cleansing Oils": "K-Beauty",
  "Sheet Masks & Packs": "K-Beauty",
  "Foundations & BB Creams": "Makeup & Nails",
  "Concealers & Primers": "Makeup & Nails",
  "Lipsticks & Lip Tints": "Makeup & Nails",
  "Mascaras & Eyeliners": "Makeup & Nails",
  "Blushes & Highlighters": "Makeup & Nails",
  "Nail Care & Polish": "Makeup & Nails",
  "Shampoos": "Hair Care",
  "Conditioners": "Hair Care",
  "Hair Serums & Oils": "Hair Care",
  "Hair Masks & Treatments": "Hair Care",
  "Perfumes & Eau De Parfum": "Fragrance",
  "Body Mists": "Fragrance",
  "Deodorants & Body Sprays": "Fragrance",
  "Body Lotions": "Personal Care",
  "Shower Gels & Washes": "Personal Care",
  "Hand & Foot Care": "Personal Care",
  "Men's Face Wash": "Men's Care",
  "Beard Care & Oils": "Men's Care",
  "Men's Moisturizers": "Men's Care"
};

export default function CategoryPage({
  categoryName,
  products = [],
  onAddToCart,
  onOpenQuickView,
  onToggleWishlist,
  wishlistIds = [],
  onNavigateHome,
  onSelectBrand
}) {
  // Determine if this is a subcategory or main category
  const isSubcategory = SUBCATEGORY_TO_PARENT[categoryName] !== undefined;
  const parentCategory = isSubcategory ? SUBCATEGORY_TO_PARENT[categoryName] : categoryName;

  const [selectedSubcat, setSelectedSubcat] = useState(isSubcategory ? categoryName : 'All');
  const [sortOption, setSortOption] = useState('default');
  const [maxPrice, setMaxPrice] = useState(100000);
  const [selectedBrand, setSelectedBrand] = useState('All');

  useEffect(() => {
    if (isSubcategory) {
      setSelectedSubcat(categoryName);
    } else {
      setSelectedSubcat('All');
    }
  }, [categoryName, isSubcategory]);

  const meta = CATEGORY_META[parentCategory] || {
    title: categoryName,
    subtitle: `Explore authentic 100% original ${categoryName} in Pakistan`,
    bannerImg: "./offline-images/a4d6510a98ebd933f90f.jpg",
    bgGradient: "from-blue-950 to-slate-900",
    subcategories: ["All"]
  };

  // Clean title for display (without any "Products" or "Catalog" suffix)
  const displayTitle = selectedSubcat !== 'All' ? selectedSubcat : (meta.title || categoryName);

  // Filter products for this specific category or subcategory
  let categoryProducts = products.filter(p => {
    if (!p) return false;
    const matchCat = p.category?.toLowerCase() === parentCategory?.toLowerCase();
    const matchSubcat = p.subcategory?.toLowerCase() === (selectedSubcat !== 'All' ? selectedSubcat.toLowerCase() : categoryName?.toLowerCase());

    if (selectedSubcat !== 'All') {
      return p.subcategory?.toLowerCase() === selectedSubcat.toLowerCase();
    }
    return matchCat || matchSubcat;
  });

  // Extract available brands in this category
  const categoryBrands = Array.from(new Set(categoryProducts.map(p => p.brand).filter(Boolean)));

  // Brand filter
  if (selectedBrand !== 'All') {
    categoryProducts = categoryProducts.filter(p => p.brand === selectedBrand);
  }

  // Price filter
  categoryProducts = categoryProducts.filter(p => p.price <= maxPrice);

  // Sorting
  if (sortOption === 'price_low') {
    categoryProducts = [...categoryProducts].sort((a, b) => a.price - b.price);
  } else if (sortOption === 'price_high') {
    categoryProducts = [...categoryProducts].sort((a, b) => b.price - a.price);
  } else if (sortOption === 'rating') {
    categoryProducts = [...categoryProducts].sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Breadcrumb Navigation Bar */}
      <div className="bg-white border-b border-slate-200 py-3 px-4 text-xs font-semibold text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center gap-2 flex-wrap">
          <button onClick={onNavigateHome} className="hover:text-blue-600 flex items-center gap-1 transition">
            <Home className="w-3.5 h-3.5" /> Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />

          {isSubcategory ? (
            <>
              <button
                onClick={() => setSelectedSubcat('All')}
                className="hover:text-blue-600 transition"
              >
                {parentCategory}
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
              <span className="text-blue-600 font-bold">{selectedSubcat}</span>
            </>
          ) : (
            <>
              <span className={selectedSubcat === 'All' ? "text-slate-900 font-bold" : "hover:text-blue-600 cursor-pointer"} onClick={() => setSelectedSubcat('All')}>
                {parentCategory}
              </span>
              {selectedSubcat !== 'All' && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
                  <span className="text-blue-600 font-bold">{selectedSubcat}</span>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Hero Category Page Banner with Luxury Beauty Backgrounds */}
      <div className={`relative h-60 sm:h-76 bg-gradient-to-r ${meta.bgGradient} overflow-hidden shadow-md text-white mb-8`}>
        <img
          src={meta.bannerImg}
          alt={displayTitle}
          onError={(e) => {
            e.target.onerror = null;
            e.target.style.display = 'none';
          }}
          className="w-full h-full object-cover object-center opacity-40 transform scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center max-w-7xl mx-auto px-6 sm:px-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-blue-300 uppercase bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full w-fit mb-3 border border-white/20 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" /> 100% Authentic {displayTitle}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight drop-shadow-md">
            {displayTitle}
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-2 max-w-2xl font-medium leading-relaxed drop-shadow-sm">
            {meta.subtitle}
          </p>
          <div className="mt-4 flex items-center gap-4 text-xs font-bold">
            <span className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Genuine Guaranteed
            </span>
            <span className="text-slate-300 hidden sm:inline">
              Showing {categoryProducts.length} Items
            </span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4">
        {/* Subcategory Pill Filters */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full no-scrollbar">
            <span className="text-xs font-black text-slate-400 uppercase tracking-wider whitespace-nowrap">Filter:</span>
            {meta.subcategories.map(sub => (
              <button
                key={sub}
                onClick={() => setSelectedSubcat(sub)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${selectedSubcat === sub
                  ? 'bg-[#1d4ed8] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
              >
                {sub}
              </button>
            ))}
          </div>

          {/* Quick Brand Filter Dropdown */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-600">Brand:</span>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold px-3 py-1.5 text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="All">All Brands ({categoryBrands.length})</option>
              {categoryBrands.map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Catalog Control Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-slate-200 gap-4">
          <div>
            <h2 className="text-xl font-black text-slate-900">
              {displayTitle}
            </h2>
            <p className="text-xs text-slate-500">
              Found {categoryProducts.length} authentic items in Pakistan
            </p>
          </div>

          {/* Controls: Price Slider & Sorting */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Price Slider */}
            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200 text-xs">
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

            {/* Sorting */}
            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200 text-xs">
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

            {/* Reset */}
            {(selectedSubcat !== 'All' || selectedBrand !== 'All' || maxPrice < 10000) && (
              <button
                onClick={() => {
                  setSelectedSubcat('All');
                  setSelectedBrand('All');
                  setMaxPrice(10000);
                  setSortOption('default');
                }}
                className="px-3 py-2 bg-indigo-50 text-[#1d4ed8] rounded-xl text-xs font-bold hover:bg-blue-100 transition flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" /> Reset
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {categoryProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-black text-slate-800">No items match your filter criteria</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your max price slider or selecting "All" subcategories to view available items.
            </p>
            <button
              onClick={() => {
                setSelectedSubcat('All');
                setSelectedBrand('All');
                setMaxPrice(10000);
              }}
              className="bg-[#1d4ed8] text-white font-black text-xs px-6 py-3 rounded-full shadow-md hover:bg-blue-700 transition"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {categoryProducts.map((product) => (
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
      </div>
    </div>
  );
}

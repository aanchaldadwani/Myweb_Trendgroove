import React, { useState } from 'react';
import {
  Search, ShoppingBag, Heart, User, Truck, HelpCircle, ChevronDown, Menu, X, Sparkles,
  Flame, ShieldCheck, Award, ArrowRight, Star, Droplets, Sun, Eye, Smile, Leaf, Feather,
  Gem, Palette, Crown, Zap
} from 'lucide-react';
import Logo from './Logo';

export default function Navbar({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenAuth,
  onOpenTrack,
  onOpenFAQ,
  user,
  allProducts = [],
  onSelectCategory,
  onSelectBrand,
  onSelectProduct,
  activeCategory
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [brandsSubmenuOpen, setBrandsSubmenuOpen] = useState(false);

  // Live search filtering
  const searchResults = searchQuery.trim() === '' ? [] : allProducts.filter(p =>
    p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category?.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 6);

  const categories = [
    {
      name: "Skincare",
      displayName: "Skincare",
      badge: null,
      description: "Dermatologist Approved Formulations",
      subcategories: [
        { name: "Face Wash & Cleansers", icon: Droplets, color: "text-blue-500 bg-blue-50" },
        { name: "Serums & Treatments", icon: Sparkles, color: "text-purple-500 bg-purple-50" },
        { name: "Moisturizers & Creams", icon: Heart, color: "text-blue-500 bg-blue-50" },
        { name: "Sunscreen & Sun Protection", icon: Sun, color: "text-amber-500 bg-amber-50" },
        { name: "Toners & Mists", icon: Leaf, color: "text-emerald-500 bg-emerald-50" },
        { name: "Lip Treatments", icon: Smile, color: "text-indigo-500 bg-indigo-50" },
        { name: "Eye Care & Serums", icon: Eye, color: "text-indigo-500 bg-indigo-50" }
      ]
    },
    {
      name: "K-Beauty",
      displayName: "K-Beauty",
      badge: "HOT",
      description: "Korean Glass Skin Essentials",
      subcategories: [
        { name: "Snail Mucin Care", icon: Sparkles, color: "text-amber-500 bg-amber-50" },
        { name: "Heartleaf Soothing Toners", icon: Leaf, color: "text-emerald-500 bg-emerald-50" },
        { name: "Korean Sunscreen SPF50+", icon: Sun, color: "text-orange-500 bg-orange-50" },
        { name: "Korean Serums & Essences", icon: Droplets, color: "text-blue-500 bg-blue-50" },
        { name: "K-Beauty Cleansing Oils", icon: Feather, color: "text-teal-500 bg-teal-50" },
        { name: "Sheet Masks & Packs", icon: Gem, color: "text-purple-500 bg-purple-50" }
      ]
    },
    {
      name: "Makeup & Nails",
      displayName: "Makeup",
      badge: null,
      description: "Flawless Long-Wear Cosmetics",
      subcategories: [
        { name: "Foundations & BB Creams", icon: Palette, color: "text-indigo-500 bg-indigo-50" },
        { name: "Concealers & Primers", icon: Sparkles, color: "text-blue-500 bg-blue-50" },
        { name: "Lipsticks & Lip Tints", icon: Heart, color: "text-blue-600 bg-blue-50" },
        { name: "Mascaras & Eyeliners", icon: Eye, color: "text-slate-700 bg-slate-100" },
        { name: "Blushes & Highlighters", icon: Gem, color: "text-amber-500 bg-amber-50" },
        { name: "Nail Care & Polish", icon: Crown, color: "text-purple-500 bg-purple-50" }
      ]
    },
    {
      name: "Hair Care",
      displayName: "Haircare",
      badge: null,
      description: "Salon Quality Nourishment",
      subcategories: [
        { name: "Shampoos", icon: Droplets, color: "text-sky-500 bg-sky-50" },
        { name: "Conditioners", icon: Feather, color: "text-emerald-500 bg-emerald-50" },
        { name: "Hair Serums & Oils", icon: Sparkles, color: "text-amber-500 bg-amber-50" },
        { name: "Hair Masks & Treatments", icon: Heart, color: "text-indigo-500 bg-indigo-50" }
      ]
    },
    {
      name: "Fragrance",
      displayName: "Fragrance",
      badge: null,
      description: "Luxury Scents & Long-Lasting Mists",
      subcategories: [
        { name: "Perfumes & Eau De Parfum", icon: Gem, color: "text-purple-500 bg-purple-50" },
        { name: "Body Mists", icon: Sparkles, color: "text-blue-500 bg-blue-50" },
        { name: "Deodorants & Body Sprays", icon: Zap, color: "text-blue-500 bg-blue-50" }
      ]
    },
    {
      name: "Personal Care",
      displayName: "Personal Care",
      badge: null,
      description: "Daily Body & Bath Hydration",
      subcategories: [
        { name: "Body Lotions", icon: Droplets, color: "text-blue-500 bg-blue-50" },
        { name: "Shower Gels & Washes", icon: Sparkles, color: "text-teal-500 bg-teal-50" },
        { name: "Hand & Foot Care", icon: Heart, color: "text-emerald-500 bg-emerald-50" }
      ]
    },
    {
      name: "Men's Care",
      displayName: "Men",
      badge: null,
      description: "Targeted Grooming & Skincare",
      subcategories: [
        { name: "Men's Face Wash", icon: Droplets, color: "text-slate-700 bg-slate-100" },
        { name: "Beard Care & Oils", icon: Crown, color: "text-amber-600 bg-amber-50" },
        { name: "Men's Moisturizers", icon: Zap, color: "text-blue-600 bg-blue-50" }
      ]
    }
  ];

  const featuredBrands = [
    { name: "CeraVe", desc: "Dermatologist Developed", origin: "USA", flag: "🇺🇸" },
    { name: "The Ordinary", desc: "Clinical Formulations", origin: "Canada", flag: "🇨🇦" },
    { name: "Cosrx", desc: "K-Beauty Snail Mucin", origin: "Korea", flag: "🇰🇷" },
    { name: "Beauty of Joseon", desc: "Hanbang Rice SPF50+", origin: "Korea", flag: "🇰🇷" },
    { name: "L'Oreal Paris", desc: "Revitalift & Infallible", origin: "France", flag: "🇫🇷" },
    { name: "Maybelline New York", desc: "Fit Me & Sky High", origin: "USA", flag: "🇺🇸" },
    { name: "Anua", desc: "Heartleaf 77% Toner", origin: "Korea", flag: "🇰🇷" },
    { name: "Nivea", desc: "Moisturizers & Body Milk", origin: "Germany", flag: "🇩🇪" },
    { name: "Garnier", desc: "Micellar Water & Vitamin C", origin: "France", flag: "🇫🇷" },
    { name: "Laneige", desc: "Lip Sleeping Masks", origin: "Korea", flag: "🇰🇷" }
  ];

  return (
    <header className="sticky top-0 z-[100] bg-white shadow-sm border-b border-slate-100 overflow-visible">
      {/* Top Announcement Bar — Royal Sapphire */}
      <div style={{ background: 'linear-gradient(135deg, #040d1a 0%, #0A1628 45%, #1e3a5f 100%)' }} className="text-white text-xs py-2 px-4 font-bold shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-6 text-center">
          <span className="flex items-center gap-1.5 whitespace-nowrap">
            <Sparkles className="w-3.5 h-3.5 flex-shrink-0 animate-pulse" style={{ color: '#93c5fd' }} />
            FREE SHIPPING across Pakistan on orders above Rs. 2,999!
          </span>
          <span className="hidden md:inline-flex items-center gap-1 text-white/90 text-[11px] border-l border-white/20 pl-6 whitespace-nowrap">
            <ShieldCheck className="w-3.5 h-3.5" style={{ color: '#60a5fa' }} /> 100% Authentic Guarantee
          </span>
          <span className="hidden lg:inline-flex items-center gap-1 text-white/90 text-[11px] border-l border-white/20 pl-6 whitespace-nowrap">
            Pay in 3x Installments with BaadMay
          </span>
        </div>
      </div>

      {/* Utility Bar */}
      <div className="bg-slate-50 border-b border-slate-200/60 text-xs text-slate-600 py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <button onClick={onOpenTrack} className="transition flex items-center gap-1.5 font-semibold" style={{ color: 'inherit' }} onMouseEnter={e => e.currentTarget.style.color = '#1d4ed8'} onMouseLeave={e => e.currentTarget.style.color = ''}>
              <Truck className="w-3.5 h-3.5" style={{ color: '#1d4ed8' }} /> Track Your TCS Order
            </button>
            <button onClick={onOpenFAQ} className="transition flex items-center gap-1.5 font-semibold" onMouseEnter={e => e.currentTarget.style.color = '#1d4ed8'} onMouseLeave={e => e.currentTarget.style.color = ''}>
              <HelpCircle className="w-3.5 h-3.5" style={{ color: '#1d4ed8' }} /> FAQs &amp; Help Center
            </button>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-bold text-slate-500">
            <span>🇵🇰 Nationwide Cash on Delivery (COD) Available</span>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3 md:gap-4 flex-wrap md:flex-nowrap">
        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-700 shrink-0"
          style={{}}
          onMouseEnter={e => e.currentTarget.style.color = '#1d4ed8'}
          onMouseLeave={e => e.currentTarget.style.color = ''}
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Brand Logo — Royal Sapphire Crest */}
        <Logo
          variant="header"
          onClick={() => onSelectCategory('All')}
          className="min-w-0"
        />

        {/* Search Bar with Live Predictive Autocomplete Dropdown */}
        <div className="relative flex-1 max-w-xl hidden md:block">
          <div className="relative">
            <input
              type="text"
              placeholder="Search 200+ original CeraVe, Cosrx, The Ordinary, Lipsticks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 250)}
              className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:bg-white transition shadow-inner font-medium" style={{}} onFocus={e => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.15)'; }} onBlur={e => { e.target.style.borderColor = ''; e.target.style.boxShadow = ''; }}
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Autocomplete Results Dropdown */}
          {isSearchFocused && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 overflow-hidden divide-y divide-slate-100">
              <div className="p-2 bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Matching Products ({searchResults.length})
              </div>
              {searchResults.map(p => (
                <div
                  key={p.id}
                  onClick={() => {
                    onSelectProduct(p);
                    setSearchQuery('');
                  }}
                  className="p-3 flex items-center gap-3 cursor-pointer transition" style={{}} onMouseEnter={e => e.currentTarget.style.background = 'rgba(30,64,175,0.05)'} onMouseLeave={e => e.currentTarget.style.background = ''}
                >
                  <img src={p.image} alt={p.name} className="w-12 h-12 object-cover rounded-lg border border-slate-200" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-extrabold text-slate-900 truncate">{p.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-black" style={{ color: '#1d4ed8' }}>Rs. {p.price.toLocaleString()}</span>
                      {p.original_price > p.price && (
                        <span className="text-[11px] text-slate-400 line-through">Rs. {p.original_price.toLocaleString()}</span>
                      )}
                      <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600 font-bold">{p.brand}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3 ml-auto md:ml-0">
          {/* User Auth */}
          <button
            onClick={onOpenAuth}
            className="flex items-center gap-2 text-slate-700 p-2 rounded-xl hover:bg-slate-50 transition"
            onMouseEnter={e => e.currentTarget.style.color = '#1d4ed8'}
            onMouseLeave={e => e.currentTarget.style.color = ''}
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#eef2ff', color: '#1e40af' }}>
              <User className="w-4 h-4" />
            </div>
            <div className="hidden lg:block text-left">
              <span className="block text-[10px] text-slate-400 font-bold leading-none">Account</span>
              <span className="text-xs font-black text-slate-800 leading-tight">
                {user ? user.name : 'Sign In / Register'}
              </span>
            </div>
          </button>

          {/* Wishlist */}
          <button
            onClick={() => onSelectCategory('Wishlist')}
            className="relative p-2.5 text-slate-700 rounded-xl hover:bg-slate-50 transition"
            onMouseEnter={e => e.currentTarget.style.color = '#1d4ed8'}
            onMouseLeave={e => e.currentTarget.style.color = ''}
            title="View Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-white text-[10px] font-black flex items-center justify-center shadow-sm" style={{ background: '#1e40af' }}>
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Shopping Cart Drawer Trigger */}
          <button
            onClick={onOpenCart}
            className="flex items-center gap-2.5 text-white px-4 py-2.5 rounded-full font-black text-xs transition shadow-md hover:shadow-lg active:scale-95"
            style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1e40af 60%, #3b82f6 100%)' }}
            onMouseEnter={e => e.currentTarget.style.background = 'linear-gradient(135deg, #050e1a 0%, #1e3a8a 60%, #1d4ed8 100%)'}
            onMouseLeave={e => e.currentTarget.style.background = 'linear-gradient(135deg, #0A1628 0%, #1e40af 60%, #3b82f6 100%)'}
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 text-slate-950 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center" style={{ background: '#93c5fd' }}>
                  {cartCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline">My Cart</span>
          </button>
        </div>
      </div>

      {/* Highfy-Style Clean Navigation Menu Bar - Single Line on All Displays */}
      <nav className="border-t border-slate-100 bg-white hidden md:block relative z-[110] overflow-visible">
        <div className="max-w-7xl mx-auto px-2 lg:px-3 flex items-center justify-between text-[11px] lg:text-[11.5px] xl:text-xs font-extrabold text-slate-800 whitespace-nowrap flex-nowrap overflow-visible">
          <button
            onClick={() => onSelectCategory('All')}
            className={`py-2.5 px-1 lg:px-1.5 xl:px-2 transition border-b-2 font-black shrink-0 ${activeCategory === 'All' ? 'border-[#1e40af] text-[#1e40af]' : 'border-transparent'}`}
            onMouseEnter={e => { if (activeCategory !== 'All') e.currentTarget.style.color = '#1d4ed8'; }}
            onMouseLeave={e => { if (activeCategory !== 'All') e.currentTarget.style.color = ''; }}
          >
            Shop All
          </button>

          {/* Mega Dropdown Categories with Eye-Catching Icons */}
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="relative group py-2.5 px-1 lg:px-1.5 xl:px-2 cursor-pointer shrink-0"
              onMouseEnter={() => setActiveSubmenu(cat.name)}
              onMouseLeave={() => setActiveSubmenu(null)}
            >
              <button
                onClick={() => onSelectCategory(cat.name)}
                className="flex items-center gap-0.5 transition font-extrabold"
                style={{ color: activeCategory === cat.name ? '#1e40af' : '' }}
                onMouseEnter={e => { if (activeCategory !== cat.name) e.currentTarget.style.color = '#1d4ed8'; }}
                onMouseLeave={e => { if (activeCategory !== cat.name) e.currentTarget.style.color = ''; }}
              >
                <span>{cat.displayName}</span>
                {cat.badge && (
                  <span className="ml-0.5 text-[8px] font-black text-white px-1 rounded-full leading-none" style={{ background: '#1e40af' }}>
                    {cat.badge}
                  </span>
                )}
                <ChevronDown className="w-3 h-3 text-slate-400 group-hover:rotate-180 transition-transform duration-200" />
              </button>

              {/* Highfy Floating Flyout Card with Eye-Catching Icons */}
              {activeSubmenu === cat.name && (
                <div
                  className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200/80 p-3.5 z-[999] animate-fadeIn ring-1 ring-black/10 before:content-[''] before:absolute before:-top-3 before:left-0 before:right-0 before:h-3"
                  onMouseEnter={() => setActiveSubmenu(cat.name)}
                  onMouseLeave={() => setActiveSubmenu(null)}
                >
                  {/* Category Header */}
                  <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-100 mb-2.5 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-black text-slate-900 block uppercase tracking-wider">
                        {cat.name}
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium block">
                        {cat.description}
                      </span>
                    </div>
                    {cat.badge ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md" style={{ color: '#1d4ed8', background: '#eef2ff' }}>
                        {cat.badge}
                      </span>
                    ) : (
                      <Sparkles className="w-3.5 h-3.5" style={{ color: '#3b82f6' }} />
                    )}
                  </div>

                  {/* Subcategories List */}
                  <div className="space-y-1 max-h-80 overflow-y-auto pr-0.5">
                    {cat.subcategories.map((sub) => {
                      const IconComp = sub.icon;
                      return (
                        <button
                          key={sub.name}
                          onClick={() => {
                            onSelectCategory(sub.name);
                            setActiveSubmenu(null);
                          }}
                          className="w-full text-left px-2.5 py-2 text-xs text-slate-700 rounded-xl transition font-semibold flex items-center justify-between group/item"
                          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(30,64,175,0.06)'; e.currentTarget.style.color = '#1d4ed8'; }}
                          onMouseLeave={e => { e.currentTarget.style.background = ''; e.currentTarget.style.color = ''; }}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className={`w-7 h-7 rounded-lg ${sub.color} flex items-center justify-center shrink-0 group-hover/item:scale-110 transition-transform shadow-xs`}>
                              <IconComp className="w-3.5 h-3.5" />
                            </div>
                            <span className="truncate">{sub.name}</span>
                          </div>
                          <ArrowRight className="w-3 h-3 text-slate-300 group-hover/item:translate-x-0.5 transition-transform shrink-0" />
                        </button>
                      );
                    })}
                  </div>

                  {/* View All Category Footer */}
                  <div className="pt-2 mt-2 border-t border-slate-100">
                    <button
                      onClick={() => {
                        onSelectCategory(cat.name);
                        setActiveSubmenu(null);
                      }}
                      className="w-full py-2 px-3 text-white rounded-xl text-xs font-black transition text-center flex items-center justify-center gap-1.5 shadow-sm"
                      style={{ background: 'linear-gradient(135deg,#0f2747,#2563eb)' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'linear-gradient(135deg,#071a33,#1d4ed8)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'linear-gradient(135deg,#0f2747,#2563eb)'}
                    >
                      <span>Explore All {cat.name}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* BRANDS MEGA DROPDOWN (Highfy Style with Country Badges & Icons) */}
          <div
            className="relative group py-2.5 px-1 lg:px-1.5 xl:px-2 cursor-pointer shrink-0"
            onMouseEnter={() => setBrandsSubmenuOpen(true)}
            onMouseLeave={() => setBrandsSubmenuOpen(false)}
          >
            <button
              onClick={() => onSelectBrand('AllBrandsDirectory')}
              className="flex items-center gap-1 font-black text-slate-900 transition"
              onMouseEnter={e => e.currentTarget.style.color = '#1d4ed8'}
              onMouseLeave={e => e.currentTarget.style.color = ''}
            >
              <Award className="w-3.5 h-3.5" style={{ color: '#2563eb' }} /> BRANDS
              <ChevronDown className="w-3 h-3 text-slate-400 group-hover:rotate-180 transition-transform duration-200" />
            </button>

            {brandsSubmenuOpen && (
              <div
                className="absolute top-full left-0 w-84 bg-white rounded-2xl shadow-2xl border border-slate-200/80 p-3.5 z-[999] animate-fadeIn ring-1 ring-black/10 before:content-[''] before:absolute before:-top-3 before:left-0 before:right-0 before:h-3"
                onMouseEnter={() => setBrandsSubmenuOpen(true)}
                onMouseLeave={() => setBrandsSubmenuOpen(false)}
              >
                <div className="px-3 py-2 rounded-xl mb-2 flex items-center justify-between" style={{ background: 'rgba(126,17,64,0.06)', border: '1px solid rgba(126,17,64,0.12)' }}>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider block" style={{ color: '#1d4ed8' }}>
                      Official Brand Stores
                    </span>
                    <span className="text-[10px] text-slate-600 font-medium block">
                      100% Genuine Direct Imports
                    </span>
                  </div>
                  <Award className="w-4 h-4" style={{ color: '#2563eb' }} />
                </div>

                <div className="max-h-72 overflow-y-auto space-y-1 pr-0.5">
                  {featuredBrands.map(b => (
                    <button
                      key={b.name}
                      onClick={() => {
                        onSelectBrand(b.name);
                        setBrandsSubmenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-1.5 rounded-xl transition flex items-center justify-between group/b"
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(126,17,64,0.05)'}
                      onMouseLeave={e => e.currentTarget.style.background = ''}
                    >
                      <div className="flex items-center gap-2 min-w-0 pr-2">
                        <span className="text-sm shrink-0">{b.flag}</span>
                        <div className="min-w-0">
                          <span className="text-xs font-black text-slate-900 transition block truncate group-hover/b:text-blue-700">
                            {b.name}
                          </span>
                          <span className="text-[10px] text-slate-400 font-medium block truncate">
                            {b.desc}
                          </span>
                        </div>
                      </div>
                      <span className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold shrink-0">
                        {b.origin}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="pt-2 mt-2 border-t border-slate-100">
                  <button
                    onClick={() => {
                      onSelectBrand('AllBrandsDirectory');
                      setBrandsSubmenuOpen(false);
                    }}
                    className="w-full py-2 text-white rounded-xl text-xs font-black transition text-center shadow-sm"
                    style={{ background: 'linear-gradient(135deg,#0f2747,#2563eb)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'linear-gradient(135deg,#071a33,#1d4ed8)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'linear-gradient(135deg,#0f2747,#2563eb)'}
                  >
                    View All Brands Directory ➔
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Highlights: Hot Deals & Best Sellers */}
          <button
            onClick={() => onSelectCategory('Hot Deals')}
            className="py-2.5 px-1 lg:px-1.5 xl:px-2 font-black flex items-center gap-0.5 rounded-lg transition shrink-0"
            style={{ color: '#1d4ed8' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(126,17,64,0.06)'}
            onMouseLeave={e => e.currentTarget.style.background = ''}
          >
            <Flame className="w-3.5 h-3.5" style={{ fill: '#1d4ed8', color: '#1d4ed8' }} /> Hot Deals
          </button>

          <button
            onClick={() => onSelectCategory('Best Sellers')}
            className="py-2.5 px-1 lg:px-1.5 xl:px-2 text-slate-900 font-black flex items-center gap-0.5 transition shrink-0"
            onMouseEnter={e => e.currentTarget.style.color = '#1d4ed8'}
            onMouseLeave={e => e.currentTarget.style.color = ''}
          >
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> Best Sellers
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 p-4 space-y-3 shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="mb-3">
            <input
              type="text"
              placeholder="Search products, brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-2.5 bg-slate-100 rounded-lg text-sm border border-slate-200 focus:outline-none"
              onFocus={e => e.target.style.borderColor = '#1d4ed8'}
              onBlur={e => e.target.style.borderColor = ''}
            />
          </div>

          <div className="space-y-1">
            <button
              onClick={() => { onSelectCategory('All'); setMobileMenuOpen(false); }}
              className="w-full text-left font-black py-2 text-slate-900 border-b border-slate-100"
            >
              Shop All Products
            </button>

            <button
              onClick={() => { onSelectBrand('AllBrandsDirectory'); setMobileMenuOpen(false); }}
              className="w-full text-left font-black py-2 flex items-center justify-between border-b border-slate-100"
              style={{ color: '#1d4ed8' }}
            >
              <span className="flex items-center gap-2">
                <Award className="w-4 h-4" /> Official Brands Directory
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {categories.map(cat => (
              <div key={cat.name} className="py-1 border-b border-slate-100">
                <button
                  onClick={() => { onSelectCategory(cat.name); setMobileMenuOpen(false); }}
                  className="w-full text-left font-bold py-1.5 text-slate-800 text-sm flex items-center justify-between"
                >
                  <span>{cat.name}</span>
                  {cat.badge && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ color: '#1d4ed8', background: '#eff6ff' }}>
                      {cat.badge}
                    </span>
                  )}
                </button>
                <div className="pl-3 py-1 space-y-1">
                  {cat.subcategories.slice(0, 4).map(sub => (
                    <button
                      key={sub.name}
                      onClick={() => { onSelectCategory(sub.name); setMobileMenuOpen(false); }}
                      className="w-full text-left text-xs text-slate-500 py-0.5 block"
                      onMouseEnter={e => e.currentTarget.style.color = '#1d4ed8'}
                      onMouseLeave={e => e.currentTarget.style.color = ''}
                    >
                      • {sub.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <button
              onClick={() => { onSelectCategory('Hot Deals'); setMobileMenuOpen(false); }}
              className="w-full text-left font-black py-2 flex items-center gap-2"
              style={{ color: '#1d4ed8' }}
            >
              <Flame className="w-4 h-4" style={{ fill: '#1d4ed8', color: '#1d4ed8' }} /> Hot Deals
            </button>
            <button
              onClick={() => { onSelectCategory('Best Sellers'); setMobileMenuOpen(false); }}
              className="w-full text-left font-black text-slate-900 py-2 flex items-center gap-2"
            >
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> Best Sellers
            </button>
            <button
              onClick={() => { onOpenTrack(); setMobileMenuOpen(false); }}
              className="w-full text-left py-2 text-slate-700 text-sm flex items-center gap-2 font-bold"
            >
              <Truck className="w-4 h-4" style={{ color: '#1d4ed8' }} /> Track TCS Order
            </button>
            <button
              onClick={() => { onOpenFAQ(); setMobileMenuOpen(false); }}
              className="w-full text-left py-2 text-slate-700 text-sm flex items-center gap-2 font-bold"
            >
              <HelpCircle className="w-4 h-4" style={{ color: '#1d4ed8' }} /> FAQs &amp; Help
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

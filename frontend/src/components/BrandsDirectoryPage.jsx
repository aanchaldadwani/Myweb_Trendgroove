import React from 'react';
import { Home, ChevronRight, ShieldCheck, Sparkles, Award } from 'lucide-react';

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

const ALL_BRANDS_LIST = [
  {
    name: "CeraVe",
    tagline: "Dermatologist Developed Skincare",
    productCount: "25+ Products",
    badge: "Top Bestseller",
    origin: "USA",
    color: "border-blue-200 bg-blue-50/50",
    textColor: "text-blue-700",
    desc: "3 Essential Ceramides & Hyaluronic Acid technology for skin barrier repair."
  },
  {
    name: "The Ordinary",
    tagline: "Clinical Formulations with Integrity",
    productCount: "20+ Products",
    badge: "Science Based",
    origin: "Canada",
    color: "border-slate-200 bg-slate-50/50",
    textColor: "text-slate-700",
    desc: "Niacinamide, Hyaluronic Acid, AHA/BHA exfoliants & active retinoids."
  },
  {
    name: "Cosrx",
    tagline: "Expecting Tomorrow K-Beauty Care",
    productCount: "18+ Products",
    badge: "K-Beauty",
    origin: "South Korea",
    color: "border-blue-200 bg-blue-50/50",
    textColor: "text-blue-700",
    desc: "Advanced Snail 96 Mucin, Low pH Cleansers & BHA Blackhead Power liquids."
  },
  {
    name: "Beauty of Joseon",
    tagline: "Korean Traditional Hanbang Beauty",
    productCount: "15+ Products",
    badge: "K-Beauty Hanbang",
    origin: "South Korea",
    color: "border-emerald-200 bg-emerald-50/50",
    textColor: "text-emerald-700",
    desc: "Relief Sun Rice + Probiotics SPF50+, Ginseng eye serums & Dynasty cream."
  },
  {
    name: "L'Oreal Paris",
    tagline: "Because You're Worth It",
    productCount: "22+ Products",
    badge: "Global Icon",
    origin: "France",
    color: "border-amber-200 bg-amber-50/50",
    textColor: "text-amber-700",
    desc: "Revitalift Hyaluronic Acid Serums, Infallible Foundations & Extraordinary Hair Oils."
  },
  {
    name: "Maybelline New York",
    tagline: "Maybe She's Born With It",
    productCount: "20+ Products",
    badge: "Top Makeup Brand",
    origin: "USA",
    color: "border-indigo-200 bg-indigo-50/50",
    textColor: "text-blue-700",
    desc: "Fit Me Foundations, SuperStay Matte Lipsticks & Sky High Mascaras."
  },
  {
    name: "Anua",
    tagline: "Heartleaf Soothing Skincare",
    productCount: "12+ Products",
    badge: "K-Beauty Viral",
    origin: "South Korea",
    color: "border-teal-200 bg-teal-50/50",
    textColor: "text-teal-700",
    desc: "Heartleaf 77% Soothing Toner, Pore Control Cleansing Oils & TXA Dark Spot Serums."
  },
  {
    name: "Nivea",
    tagline: "100 Years of Skincare Trust",
    productCount: "15+ Products",
    badge: "Personal Care",
    origin: "Germany",
    color: "border-indigo-200 bg-indigo-50/50",
    textColor: "text-indigo-700",
    desc: "Soft Moisturizing Creams, Intense Body Milks, SPF 50 Lotions & Men's Deep Carbon Wash."
  },
  {
    name: "Garnier",
    tagline: "Natural Beauty & Vitamin C Care",
    productCount: "14+ Products",
    badge: "Skincare Essential",
    origin: "France",
    color: "border-lime-200 bg-lime-50/50",
    textColor: "text-lime-700",
    desc: "Micellar Cleansing Water, Bright Complete 30x Vitamin C Serums & Hair Foods."
  },
  {
    name: "Laneige",
    tagline: "Water Bank Hydration Specialist",
    productCount: "10+ Products",
    badge: "Luxury K-Beauty",
    origin: "South Korea",
    color: "border-sky-200 bg-sky-50/50",
    textColor: "text-sky-700",
    desc: "Lip Sleeping Masks, Water Bank Blue Hyaluronic Creams & Lavender Sleeping Masks."
  }
];

export default function BrandsDirectoryPage({ onSelectBrand, onNavigateHome }) {
  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200 py-3 px-4 text-xs font-semibold text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <button onClick={onNavigateHome} className="hover:text-blue-600 flex items-center gap-1 transition">
            <Home className="w-3.5 h-3.5" /> Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <span className="text-slate-900 font-bold">Official Brands Directory</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white py-12 px-6 shadow-md mb-8">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-black text-blue-300 uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/20">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 100% Authorized Import Partners
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight drop-shadow-sm">
            Official Brand Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl font-medium leading-relaxed">
            Shop directly from official brand stores in Pakistan. 100% genuine products with manufacturer batch codes &amp; TCS express delivery.
          </p>
        </div>
      </div>

      {/* Brands Cards Grid */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_BRANDS_LIST.map((brand) => {
            const brandImg = BRAND_IMAGES[brand.name] || BRAND_IMAGES['CeraVe'];
            return (
              <div
                key={brand.name}
                onClick={() => onSelectBrand(brand.name)}
                className={`rounded-3xl border bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer group flex flex-col justify-between ${brand.color}`}
              >
                {/* Brand photo banner */}
                <div className="h-40 overflow-hidden relative bg-slate-900">
                  <img
                    src={brandImg}
                    alt={brand.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = './offline-images/05021180948dd57eea7f.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <span className={`absolute top-3 right-3 text-[10px] font-black px-2.5 py-1 rounded-full bg-white/95 shadow-sm ${brand.textColor}`}>
                    {brand.badge}
                  </span>
                  <span className="absolute bottom-2 left-3 text-[10px] font-bold text-white bg-black/40 backdrop-blur-md px-2 py-0.5 rounded">
                    Origin: {brand.origin}
                  </span>
                </div>

                {/* Brand Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-xl font-black text-slate-900 group-hover:text-[#1d4ed8] transition">
                      {brand.name}
                    </h3>
                    <p className="text-xs font-bold text-[#1d4ed8] mt-0.5">
                      {brand.tagline}
                    </p>
                    <p className="text-xs text-slate-600 mt-2 font-medium leading-relaxed">
                      {brand.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-black text-slate-800 bg-slate-100 px-3 py-1 rounded-full">
                      {brand.productCount}
                    </span>
                    <button className="bg-[#1d4ed8] group-hover:bg-blue-700 text-white text-xs font-black px-4 py-2 rounded-xl transition flex items-center gap-1 shadow-sm">
                      Visit Store ➔
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

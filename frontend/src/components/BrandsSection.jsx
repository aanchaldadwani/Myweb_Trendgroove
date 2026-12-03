import React from 'react';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import { getBrandLogoSvg } from '../utils/imageFallback';

const BRANDS = [
  {
    name: "CeraVe",
    tagline: "Dermatologist Developed",
    productCount: "25+ Products",
    badge: "Bestseller",
    textColor: "text-blue-600",


    bannerImg: "./offline-images/05021180948dd57eea7f.jpg"
  },
  {
    name: "The Ordinary",
    tagline: "Clinical Formulations",
    productCount: "20+ Products",
    badge: "Science-Based",
    textColor: "text-slate-600",
    bannerImg: "./offline-images/2e8654f04b83fd37c7ce.jpg"
  },
  {
    name: "Cosrx",
    tagline: "K-Beauty Leader",
    productCount: "18+ Products",
    badge: "K-Beauty",
    textColor: "text-blue-600",
    bannerImg: "./offline-images/de2ec12c195ed1126e8f.jpg"
  },
  {
    name: "Beauty of Joseon",
    tagline: "Korean Hanbang Beauty",
    productCount: "15+ Products",
    badge: "K-Beauty",
    textColor: "text-emerald-600",
    bannerImg: "./offline-images/9603e8531b911b4a4384.jpg"
  },
  {
    name: "L'Oreal Paris",
    tagline: "Because You're Worth It",
    productCount: "22+ Products",
    badge: "Global Icon",
    textColor: "text-amber-600",
    bannerImg: "./offline-images/3dfc198303bb078b6f86.jpg"
  },
  {
    name: "Maybelline New York",
    tagline: "Maybe She's Born With It",
    productCount: "20+ Products",
    badge: "Top Makeup",
    textColor: "text-blue-600",
    bannerImg: "./offline-images/06e609a40cfe1f18823b.jpg"
  }
];

export default function BrandsSection({ onSelectBrand, activeBrand }) {
  return (
    <section className="py-12 border-b border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-1" style={{ color: '#1d4ed8', background: 'rgba(30,64,175,0.07)' }}>
              <ShieldCheck className="w-3.5 h-3.5" /> Official Authorized Distributors
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Shop Top Featured Brands
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-lg">
              Explore 100% genuine skincare &amp; cosmetics from top international brands imported directly into Pakistan.
            </p>
          </div>
          <button
            onClick={() => onSelectBrand('AllBrandsDirectory')}
            className="flex items-center gap-1 text-xs font-bold transition"
            style={{ color: '#1d4ed8' }}
            onMouseEnter={e => e.currentTarget.style.color = '#071a33'}
            onMouseLeave={e => e.currentTarget.style.color = '#1d4ed8'}
          >
            View All Brands Directory <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* 6 Featured Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {BRANDS.map((brand) => {
            const isSelected = activeBrand === brand.name;

            return (
              <div
                key={brand.name}
                onClick={() => onSelectBrand(brand.name)}
                className={`relative rounded-2xl border overflow-hidden cursor-pointer group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-white ${isSelected ? 'ring-2 border-blue-700' : 'border-slate-200 hover:border-blue-300'
                  }`}
                style={isSelected ? { borderColor: '#1d4ed8' } : {}}
              >
                {/* Brand cover - Real product photography */}
                <div className="h-28 overflow-hidden relative bg-slate-100">
                 <img
  src={getBrandLogoSvg(brand.name)}
  alt={brand.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = './offline-images/89e41ea9fbe5f2f78ab3.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  {/* Badge */}
                  <span className={`absolute top-2 right-2 text-[9px] font-black px-2 py-0.5 rounded-full bg-white/95 shadow-sm ${brand.textColor}`}>
                    {brand.badge}
                  </span>
                </div>

                {/* Brand info */}
                <div className="p-3">
                  <h3 className="text-xs font-black text-slate-900 transition leading-tight flex items-center gap-1"
                    onMouseEnter={e => e.currentTarget.style.color = '#1d4ed8'}
                    onMouseLeave={e => e.currentTarget.style.color = ''}>
                    {brand.name}
                  </h3>
                  <p className="text-[10px] text-slate-500 mt-0.5 font-medium line-clamp-1">
                    {brand.tagline}
                  </p>
                  <div className="mt-2 flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded" style={{ color: '#1d4ed8', background: 'rgba(30,64,175,0.07)' }}>
                      {brand.productCount}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold group-hover:translate-x-0.5 transition">
                      Shop ➔
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

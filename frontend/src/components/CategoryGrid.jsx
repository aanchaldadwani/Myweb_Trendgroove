import React from 'react';
import { Sparkles, Droplets, Sun, Palette, Feather, Gem, Zap } from 'lucide-react';

export default function CategoryGrid({ onSelectCategory, activeCategory }) {
  const categoryCards = [
    {
      name: "Skincare",
      displayName: "Skincare",
      count: "50+ Products",
      image: "./offline-images/2e8654f04b83fd37c7ce.jpg",
      tag: "Dermatologist Approved",
      color: "from-sky-500/80 to-blue-600/80"
    },
    {
      name: "K-Beauty",
      displayName: "K-Beauty",
      count: "30+ Products",
      image: "./offline-images/6ea798b625f2d605efab.jpg",
      tag: "🇰🇷 Korean Glass Skin",
      highlight: true,
      color: "from-pink-500/80 to-indigo-600/80"
    },
    {
      name: "Makeup & Nails",
      displayName: "Makeup & Nails",
      count: "40+ Products",
      image: "./offline-images/0d83a610f2c61d2a4d33.jpg",
      tag: "Trending Shades",
      color: "from-blue-500/80 to-purple-600/80"
    },
    {
      name: "Hair Care",
      displayName: "Hair Care",
      count: "25+ Products",
      image: "./offline-images/b6e8932f88710544521e.jpg",
      tag: "Salon Formulas",
      color: "from-amber-500/80 to-orange-600/80"
    },
    {
      name: "Fragrance",
      displayName: "Fragrance",
      count: "30+ Products",
      image: "./offline-images/88756504bcca1eb66e57.jpg",
      tag: "Luxury EDP Scents",
      color: "from-purple-500/80 to-indigo-600/80"
    },
    {
      name: "Personal Care",
      displayName: "Personal Care",
      count: "20+ Products",
      image: "./offline-images/0ac58223a903a2341ed9.jpg",
      tag: "Daily Spa Bath",
      color: "from-emerald-500/80 to-teal-600/80"
    },
    {
      name: "Men's Care",
      displayName: "Men's Care",
      count: "20+ Products",
      image: "./offline-images/2e78a989c4c40a03cca7.jpg",
      tag: "Barbershop Grooming",
      color: "from-slate-700/80 to-zinc-800/80"
    }
  ];

  return (
    <section className="py-12 bg-slate-50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-black tracking-widest uppercase flex items-center gap-1.5 mb-1 px-3 py-1 rounded-full w-fit" style={{ color: '#1d4ed8', background: 'rgba(30,64,175,0.07)' }}>
              <Sparkles className="w-3.5 h-3.5" /> Curated Collections
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              Explore By Category
            </h2>
          </div>
          <p className="text-xs text-slate-500 max-w-xs mt-2 md:mt-0 font-medium">
            Browse 200+ authentic beauty products from top international cosmetics brands.
          </p>
        </div>

        {/* 7 Distinct Professional Category Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
          {categoryCards.map((cat) => {
            const isSelected = activeCategory === cat.name;

            return (
              <div
                key={cat.name}
                onClick={() => onSelectCategory(cat.name)}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer border bg-white transition-all duration-300 transform hover:-translate-y-1.5 shadow-sm hover:shadow-xl flex flex-col justify-between ${isSelected
                  ? 'ring-2 border-blue-700'
                  : cat.highlight
                    ? 'border-blue-300 ring-1 ring-blue-200'
                    : 'border-slate-200/80 hover:border-blue-300'
                  }`}
                style={isSelected ? { borderColor: '#1d4ed8', '--tw-ring-color': '#1d4ed8' } : {}}
              >
                {/* Visual Category Photo */}
                <div className="h-32 overflow-hidden relative bg-slate-900">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = './offline-images/a77bae3713d6c0a30e9f.jpg';
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                  {cat.highlight && (
                    <span className="absolute top-2 right-2 bg-blue-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-sm">
                      HOT
                    </span>
                  )}
                  <span className="absolute bottom-2 left-2 right-2 text-center text-white text-[9.5px] font-extrabold bg-black/40 backdrop-blur-sm rounded-md px-1.5 py-0.5 truncate border border-white/10">
                    {cat.tag}
                  </span>
                </div>

                {/* Card Bottom Meta */}
                <div className="p-2.5 text-center bg-white">
                  <h3 className="text-xs font-black text-slate-900 transition leading-tight truncate"
                    onMouseEnter={e => e.currentTarget.style.color = '#1d4ed8'}
                    onMouseLeave={e => e.currentTarget.style.color = ''}>
                    {cat.displayName}
                  </h3>
                  <span className="text-[10px] font-bold text-slate-400 block mt-0.5">
                    {cat.count}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

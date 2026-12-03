import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ShoppingBag, ShieldCheck } from 'lucide-react';

export default function HeroSlider({ onShopNow }) {
  const slides = [
    {
      id: 1,
      title: "Pakistan's Most Loved Beauty Store",
      subtitle: "100% Original Cosmetics, Skincare & Fragrances",
      offer: "UP TO 40% OFF ON BESTSELLERS",
      bgImage: "./offline-images/e4692754c7b58392f5a0.jpg",
      cta: "Shop Bestsellers Now",
      badge: "Free Shipping Over Rs. 2,999"
    },
    {
      id: 2,
      title: "Dermatologist Approved Skincare",
      subtitle: "CeraVe, The Ordinary, Cosrx, Anua & Beauty of Joseon",
      offer: "PAY IN 3 EASY INSTALLMENTS WITH BAADMAY",
      bgImage:  "./offline-images/hero-skincare.png",
      cta: "Explore Skincare",
      badge: "Pay 1/3 Now, Rest Later"
    },
    {
      id: 3,
      title: "Luxury Fragrance & Body Mists",
      subtitle: "Victoria's Secret, Bath & Body Works & Arabian Ouds",
      offer: "BUY 2 GET EXTRA 15% OFF",
      bgImage: "./offline-images/bb127d0ed83f38f88f30.jpg",
      cta: "Discover Perfumes",
      badge: "Exclusive Fragrance Deals"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative w-full h-[380px] sm:h-[480px] bg-slate-900 overflow-hidden shadow-lg">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
        >
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/60 to-transparent z-10" />
          <img
            src={slide.bgImage}
            alt={slide.title}
            className="w-full h-full object-cover object-center transform scale-105 transition duration-10000 ease-out"
          />

          {/* Text Content */}
          <div className="absolute inset-0 z-20 max-w-7xl mx-auto px-6 flex flex-col justify-center text-white">
            <div className="max-w-xl space-y-4">
              <span className="inline-flex items-center gap-1.5 bg-blue-600/90 text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                <Sparkles className="w-3.5 h-3.5" />
                {slide.badge}
              </span>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight drop-shadow-md">
                {slide.title}
              </h1>

              <p className="text-sm sm:text-lg text-slate-200 font-medium leading-relaxed">
                {slide.subtitle}
              </p>

              <div className="pt-2">
                <span className="text-xs font-bold text-amber-300 block mb-3 tracking-widest uppercase">
                  ⚡ {slide.offer}
                </span>
                <button
                  onClick={onShopNow}
                  className="bg-white text-slate-950 hover:bg-blue-600 hover:text-white px-7 py-3.5 rounded-full font-extrabold text-sm transition transform hover:scale-105 flex items-center gap-2 shadow-xl"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {slide.cta}
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Nav Controls */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-white/20 hover:bg-white text-white hover:text-slate-900 backdrop-blur-md transition"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-white/20 hover:bg-white text-white hover:text-slate-900 backdrop-blur-md transition"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-3 h-3 rounded-full transition-all ${idx === currentSlide ? 'bg-blue-600 w-8' : 'bg-white/50 hover:bg-white'
              }`}
          />
        ))}
      </div>
    </div>
  );
}

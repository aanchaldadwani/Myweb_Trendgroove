import React from 'react';

/**
 * TrendGroove — La Prairie / Estée Lauder Inspired
 * Royal Sapphire & Frosted Platinum Luxury Brand Logo
 *
 * Design elements:
 *  - Faceted octagonal royal crest in Deep Navy (#0A1628)
 *  - Platinum silver shimmer border
 *  - 8-Point Star with electric sapphire gleam
 *  - Interlocked T·G platinum monogram
 *  - Dual-weight serif + sans luxury wordmark
 *  - "Premium Beauty & Clinical Luxury" tagline
 */
export default function Logo({ variant = 'header', onClick, className = '' }) {
  const isFooter = variant === 'footer';
  const isCompact = variant === 'compact';

  return (
    <div
      onClick={onClick}
      className={`group cursor-pointer select-none flex items-center gap-3 transition-transform duration-300 hover:scale-[1.02] ${className}`}
    >
      {/* ─── Octagonal Gem Crest ─── */}
      <div className="relative shrink-0 flex items-center justify-center">
        <svg
          className={`${isCompact ? 'w-8 h-8' : isFooter ? 'w-10 h-10' : 'w-10 h-10 sm:w-11 sm:h-11'
            } transition-transform duration-500 group-hover:rotate-[8deg]`}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Deep Navy background */}
            <linearGradient id="bgNavy" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#050e1a" />
              <stop offset="45%" stopColor="#0A1628" />
              <stop offset="100%" stopColor="#071120" />
            </linearGradient>

            {/* Frosted Platinum border */}
            <linearGradient id="platBorder" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="30%" stopColor="#d1d9e6" />
              <stop offset="65%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>

            {/* Inner monogram shine */}
            <linearGradient id="platMonogram" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="50%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>

            {/* Sapphire electric star */}
            <linearGradient id="sapphireStar" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#93c5fd" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>

            <filter id="royalGlow" x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#3b82f6" floodOpacity="0.4" />
            </filter>
          </defs>

          {/* Outer faceted octagon */}
          <polygon
            points="30,5 70,5 95,30 95,70 70,95 30,95 5,70 5,30"
            fill="url(#bgNavy)"
            stroke="url(#platBorder)"
            strokeWidth="3.5"
            filter="url(#royalGlow)"
          />

          {/* Inner dotted filigree ring */}
          <polygon
            points="33,13 67,13 87,33 87,67 67,87 33,87 13,67 13,33"
            fill="none"
            stroke="url(#platBorder)"
            strokeWidth="0.9"
            strokeDasharray="3 2.5"
            opacity="0.55"
          />

          {/* ─── T·G Royal Monogram ─── */}
          {/* "T" crossbar & stem */}
          <line x1="30" y1="33" x2="70" y2="33" stroke="url(#platMonogram)" strokeWidth="4" strokeLinecap="round" />
          <line x1="50" y1="33" x2="50" y2="70" stroke="url(#platMonogram)" strokeWidth="4" strokeLinecap="round" />

          {/* "G" arc — right quadrant */}
          <path
            d="M62 47 C61 39 52 36 43 41 C33 47 33 63 44 67 C55 71 64 65 64 56 L50 56"
            fill="none"
            stroke="url(#platBorder)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 8-Point Sapphire Star (top-right accent) */}
          <g transform="translate(67,10) scale(0.62)">
            <path
              d="M12 0 L14.5 8.5 L23 11 L14.5 13.5 L12 22 L9.5 13.5 L1 11 L9.5 8.5 Z"
              fill="url(#sapphireStar)"
              opacity="0.95"
            />
            <circle cx="12" cy="11" r="2.2" fill="#bfdbfe" opacity="0.85" />
          </g>

          {/* Bottom accent dot */}
          <circle cx="50" cy="80" r="2.5" fill="url(#platBorder)" opacity="0.9" />
        </svg>
      </div>

      {/* ─── Wordmark ─── */}
      <div className="flex flex-col leading-none">
        {/* Main brand name */}
        <div className={`flex items-baseline gap-1 ${isCompact ? 'text-lg' : 'text-xl sm:text-2xl'}`}>
          <span className={`font-black tracking-wide ${isFooter ? 'text-slate-100' : 'text-slate-900'}`}>
            TREND
          </span>
          <span
            className="font-black tracking-wide"
            style={{
              background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 40%, #0A1628 80%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            GROOVE
          </span>
        </div>

        {/* Platinum separator line */}
        <div className="flex items-center gap-1.5 my-0.5">
          <div
            className="flex-1 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #94a3b8, transparent)' }}
          />
          <span className={`text-[7px] font-black tracking-[0.18em] ${isFooter ? 'text-blue-400' : 'text-blue-700'}`}>
            ✦
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #94a3b8, transparent)' }}
          />
        </div>

        {/* Tagline */}
        <span
          className={`text-[8px] font-black uppercase tracking-[0.25em] ${isFooter ? 'text-slate-400' : 'text-blue-900'
            }`}
        >
          Premium Beauty &amp; Clinical Luxury
        </span>
      </div>
    </div>
  );
}

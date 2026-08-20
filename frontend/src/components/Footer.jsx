import React from 'react';
import { Mail, Phone, MapPin, ShieldCheck, Heart, Send, Truck, RotateCcw, Headphones, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function Footer({ onSelectCategory, onOpenTrack, onOpenFAQ }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setNewsletterEmail('');
    }
  };

  const SAP = '#0A1628';         // Deep Navy
  const SAP_MID = '#1e3a5f';     // Mid Navy
  const SAP_BLUE = '#1e40af';    // Electric Sapphire
  const SAP_LIGHT = '#3b82f6';   // Light Sapphire
  const PLAT = '#94a3b8';        // Platinum Silver
  const PLAT_LIGHT = '#e2e8f0';  // Light Platinum

  return (
    <footer className="text-slate-300 font-sans" style={{ background: '#040d1a', borderTop: `1px solid ${SAP_MID}` }}>

      {/* 1. Value / Trust Guarantees Bar */}
      <div className="py-8 px-4" style={{ background: '#07142a', borderBottom: `1px solid ${SAP_MID}` }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: ShieldCheck, title: '100% Authentic', desc: 'Guaranteed genuine & imported directly' },
            { icon: Truck, title: 'Express Delivery', desc: '24–72h nationwide shipping via TCS' },
            { icon: RotateCcw, title: '7-Day Easy Returns', desc: 'Hassle-free replacement guarantee' },
            { icon: Headphones, title: 'Beauty Helpline', desc: 'Dedicated WhatsApp & Call support' },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-center gap-3.5 p-4 rounded-2xl transition"
              style={{ background: 'rgba(30,64,175,0.07)', border: `1px solid ${SAP_MID}` }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${SAP_LIGHT}55`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = SAP_MID; }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(30,64,175,0.18)', border: `1px solid rgba(59,130,246,0.25)` }}
              >
                <Icon className="w-6 h-6" style={{ color: '#60a5fa' }} />
              </div>
              <div>
                <h4 className="text-xs font-black text-white uppercase tracking-wider">{title}</h4>
                <p className="text-[11px] font-medium" style={{ color: PLAT }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Main 4-Column Footer Area */}
      <div className="max-w-7xl mx-auto px-4 pt-14 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10" style={{ borderBottom: `1px solid ${SAP_MID}` }}>

        {/* Col 1: Brand & Contact Info */}
        <div className="space-y-4">
          {/* Brand badge */}
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-md"
              style={{ background: `linear-gradient(135deg, ${SAP} 0%, ${SAP_BLUE} 100%)`, boxShadow: '0 4px 14px rgba(30,64,175,0.4)' }}
            >
              TG
            </div>
            <div>
              <span className="text-2xl font-black text-white tracking-tight">
                Trend<span style={{ color: '#60a5fa' }}>Groove</span>
              </span>
              <span className="block text-[9px] tracking-widest font-bold uppercase -mt-0.5" style={{ color: PLAT }}>
                Beauty &amp; Cosmetics Pakistan
              </span>
            </div>
          </div>

          <p className="text-xs leading-relaxed" style={{ color: PLAT }}>
            Pakistan's leading online beauty destination for 100% authentic cosmetics, dermatologist-approved skincare, authentic K-beauty, and luxury fragrances. Pay in 3 easy installments with BaadMay!
          </p>

          <div className="space-y-2.5 text-xs pt-1" style={{ color: PLAT }}>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 shrink-0" style={{ color: '#60a5fa' }} />
              <span className="font-semibold" style={{ color: PLAT_LIGHT }}>+92 300 1234567 (Mon–Sat 10am–8pm)</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 shrink-0" style={{ color: '#60a5fa' }} />
              <span>support@trendgroove.pk</span>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 shrink-0" style={{ color: '#60a5fa' }} />
              <span>Gulberg III, Lahore &amp; Clifton, Karachi</span>
            </div>
          </div>
        </div>

        {/* Col 2: Customer Support */}
        <div>
          <h3
            className="text-xs font-black text-white uppercase tracking-wider mb-4 pl-2.5"
            style={{ borderLeft: `2px solid ${SAP_LIGHT}` }}
          >
            Customer Care &amp; Policies
          </h3>
          <ul className="space-y-2.5 text-xs" style={{ color: PLAT }}>
            {[
              { label: 'Track Your TCS Order', fn: onOpenTrack },
              { label: 'FAQs & Help Center', fn: onOpenFAQ },
              { label: 'BaadMay 3-Installment Guide', fn: onOpenFAQ },
              { label: '100% Authenticity Guarantee', fn: onOpenFAQ },
              { label: '7-Day Return & Exchange Policy', fn: onOpenFAQ },
              { label: 'Shipping & Delivery Information', fn: onOpenFAQ },
              { label: 'Privacy & Cookie Policy', fn: onOpenFAQ },
              { label: 'Terms of Service', fn: onOpenFAQ },
            ].map(({ label, fn }) => (
              <li key={label}>
                <button
                  onClick={fn}
                  className="text-left transition"
                  style={{ color: PLAT }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#93c5fd'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = PLAT; }}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Categories */}
        <div>
          <h3
            className="text-xs font-black text-white uppercase tracking-wider mb-4 pl-2.5"
            style={{ borderLeft: `2px solid ${SAP_LIGHT}` }}
          >
            Popular Categories
          </h3>
          <ul className="space-y-2.5 text-xs" style={{ color: PLAT }}>
            {[
              { label: 'Skincare & Serums', cat: 'Skincare' },
              { label: 'Korean Beauty', cat: 'K-Beauty', badge: 'HOT' },
              { label: 'Makeup & Foundations', cat: 'Makeup & Nails' },
              { label: 'Hair Care & Shampoos', cat: 'Hair Care' },
              { label: 'Perfumes & Body Mists', cat: 'Fragrance' },
              { label: 'Body Lotions & Shower Gels', cat: 'Personal Care' },
              { label: "Men's Grooming & Face Wash", cat: "Men's Care" },
            ].map(({ label, cat, badge }) => (
              <li key={cat}>
                <button
                  onClick={() => onSelectCategory(cat)}
                  className="text-left transition flex items-center gap-1.5"
                  style={{ color: PLAT }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#93c5fd'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = PLAT; }}
                >
                  <span>{label}</span>
                  {badge && (
                    <span className="text-[9px] px-1.5 rounded font-bold text-white" style={{ background: SAP_BLUE }}>
                      {badge}
                    </span>
                  )}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => onSelectCategory('Hot Deals')}
                className="font-black transition"
                style={{ color: '#60a5fa' }}
                onMouseEnter={e => { e.currentTarget.style.textDecoration = 'underline'; }}
                onMouseLeave={e => { e.currentTarget.style.textDecoration = 'none'; }}
              >
                🔥 Hot Flash Sale Deals
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4: Newsletter */}
        <div>
          <h3
            className="text-xs font-black text-white uppercase tracking-wider mb-4 pl-2.5"
            style={{ borderLeft: `2px solid ${SAP_LIGHT}` }}
          >
            Join VIP Beauty Club
          </h3>
          <p className="text-xs mb-4 leading-relaxed" style={{ color: PLAT }}>
            Subscribe to get secret promo discount vouchers, new K-beauty arrivals, and sale alerts!
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2.5">
            <div className="relative">
              <input
                type="email"
                placeholder="Enter your email address..."
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full pl-3.5 pr-11 py-3 rounded-xl text-xs text-white focus:outline-none placeholder:text-slate-500"
                style={{ background: 'rgba(30,64,175,0.12)', border: `1px solid ${SAP_MID}` }}
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 p-2 rounded-lg text-white transition"
                style={{ background: `linear-gradient(135deg, ${SAP_BLUE} 0%, ${SAP_LIGHT} 100%)` }}
                title="Subscribe"
                onMouseEnter={e => { e.currentTarget.style.background = `linear-gradient(135deg, #1e3a8a 0%, ${SAP_BLUE} 100%)`; }}
                onMouseLeave={e => { e.currentTarget.style.background = `linear-gradient(135deg, ${SAP_BLUE} 0%, ${SAP_LIGHT} 100%)`; }}
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
            {subscribed && (
              <div className="flex items-center gap-1.5 text-[11px] font-bold p-2 rounded-lg" style={{ color: '#6ee7b7', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)' }}>
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Subscribed! Check your inbox for Rs. 500 OFF promo code.</span>
              </div>
            )}
          </form>

          {/* Payment Badges Strip */}
          <div className="mt-6 pt-4" style={{ borderTop: `1px solid ${SAP_MID}` }}>
            <span className="text-[10px] uppercase tracking-widest font-black block mb-2.5" style={{ color: PLAT }}>
              Accepted Payment Methods
            </span>
            <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-black">
              {['COD', 'VISA', 'MASTERCARD', 'UNIONPAY'].map(m => (
                <span key={m} className="px-2 py-1 rounded" style={{ background: 'rgba(255,255,255,0.06)', border: `1px solid ${SAP_MID}`, color: PLAT_LIGHT }}>
                  {m}
                </span>
              ))}
              <span className="px-2.5 py-1 rounded font-black" style={{ background: 'rgba(30,64,175,0.08)', border: '1px solid rgba(30,64,175,0.18)', color: '#93c5fd' }}>
                ⚡ BAADMAY 3x
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between text-xs gap-4" style={{ color: PLAT }}>
        <span>© 2026 TrendGroove Pakistan. All Rights Reserved.</span>
        <div className="flex items-center gap-1">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 fill-blue-500" style={{ color: '#3b82f6' }} />
          <span>for Beauty Enthusiasts in Pakistan</span>
        </div>
      </div>
    </footer>
  );
}

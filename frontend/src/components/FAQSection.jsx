import React, { useState } from 'react';
import { Search, ChevronDown, HelpCircle, ShieldCheck, Truck, RefreshCw, Zap } from 'lucide-react';

export default function FAQSection({ onBackToStore }) {
  const [search, setSearch] = useState('');
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: "Ordering & Stock",
      question: "How do I place an order on TrendGroove?",
      answer: "Select your desired cosmetics or skincare items, add them to your cart, click 'Checkout', enter your shipping details, and select your preferred payment method (Cash on Delivery, Credit Card, or BaadMay 3-Installments)."
    },
    {
      category: "Ordering & Stock",
      question: "Are all 200+ products shown in stock?",
      answer: "Yes! All products listed on TrendGroove are physically stored in our Karachi & Lahore fulfillment hubs and are ready for immediate dispatch across Pakistan."
    },
    {
      category: "BaadMay Installments",
      question: "What is BaadMay 3 Easy Installments?",
      answer: "BaadMay allows you to split your order total into 3 equal monthly payments with 0% interest and 0 hidden fees. You pay 1/3 at checkout and the remaining 2 payments over the next 2 months."
    },
    {
      category: "BaadMay Installments",
      question: "Is there any extra fee or markup for using BaadMay?",
      answer: "No! BaadMay charges zero interest and zero markup when paid on time."
    },
    {
      category: "Shipping & Delivery",
      question: "What are your delivery charges and delivery times in Pakistan?",
      answer: "We offer FREE SHIPPING across Pakistan on orders over Rs. 2,999! Standard delivery is Rs. 199. Orders are delivered within 2 to 4 business days via TCS Express."
    },
    {
      category: "Shipping & Delivery",
      question: "How can I track my parcel status?",
      answer: "Click the 'Track Your Order' button in the top navigation bar, enter your Order ID (e.g. TG-582910), and view real-time courier updates!"
    },
    {
      category: "Product Authenticity",
      question: "Are your cosmetics and skincare 100% genuine and original?",
      answer: "Absolutely! TrendGroove guarantees 100% authentic products sourced directly from authorized brand distributors and official brand representatives worldwide."
    },
    {
      category: "Returns & Exchange",
      question: "What is TrendGroove's return policy?",
      answer: "We offer a 7-day return policy for unopened, sealed, or damaged items received upon delivery. Contact our support team for instant replacement."
    }
  ];

  const filteredFaqs = faqs.filter(f =>
    f.question.toLowerCase().includes(search.toLowerCase()) ||
    f.answer.toLowerCase().includes(search.toLowerCase()) ||
    f.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        {/* Title Header */}
        <div className="text-center mb-10">
          <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-1">
            Help Center & Support
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-xs text-slate-500 mt-2 max-w-md mx-auto">
            Everything you need to know about ordering, delivery, authenticity, and BaadMay 3-installment payments on TrendGroove.
          </p>

          {/* Search bar */}
          <div className="mt-6 max-w-lg mx-auto relative">
            <input
              type="text"
              placeholder="Search FAQ questions (e.g. BaadMay, delivery, original)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-full text-xs shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          </div>
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm transition"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-extrabold text-sm text-slate-900 hover:text-blue-600 transition"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold bg-indigo-50 text-blue-600 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {faq.category}
                    </span>
                    <span>{faq.question}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition transform ${isOpen ? 'rotate-180 text-blue-600' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Back to store CTA */}
        <div className="mt-10 text-center">
          <button
            onClick={onBackToStore}
            className="bg-slate-900 text-white font-extrabold text-xs px-8 py-3.5 rounded-full shadow-md hover:bg-slate-800 transition"
          >
            Back to Shopping Catalog
          </button>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { Home, ChevronRight, Star, Heart, ShoppingBag, Zap, ShieldCheck, Truck, RefreshCw, Check, Share2 } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

export default function ProductDetailPage({
  product,
  allProducts,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  isWishlisted,
  onNavigateHome,
  onSelectCategory,
  onOpenQuickView
}) {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const baadMayAmount = Math.round((product.price * quantity) / 3);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  // Find related products in same category
  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200 py-3 px-4 text-xs font-semibold text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center gap-2 flex-wrap">
          <button onClick={onNavigateHome} className="flex items-center gap-1 transition" onMouseEnter={e => e.currentTarget.style.color='#1d4ed8'} onMouseLeave={e => e.currentTarget.style.color=''}>
            <Home className="w-3.5 h-3.5" /> Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <button onClick={() => onSelectCategory(product.category)} className="transition" onMouseEnter={e => e.currentTarget.style.color='#1d4ed8'} onMouseLeave={e => e.currentTarget.style.color=''}>
            {product.category}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <span className="text-slate-900 font-bold truncate max-w-xs">{product.name}</span>
        </div>
      </div>

      {/* Product Detail Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Left: Product Image Box */}
            <div className="space-y-4">
              <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  onError={(e) => handleImageError(e, product.category, product.brand, product.id)}
                  className="w-full h-full object-cover object-center"
                />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
                  {product.discount_percentage > 0 && (
                    <span className="text-white text-xs font-black px-3 py-1 rounded-full shadow-md uppercase" style={{ background: '#1e40af' }}>
                      {product.discount_percentage}% OFF
                    </span>
                  )}
                  {product.is_bestseller && (
                    <span className="bg-amber-500 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full shadow-md uppercase">
                      Bestseller
                    </span>
                  )}
                </div>

                {/* Wishlist button */}
                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md transition shadow-md ${isWishlisted ? 'text-white' : 'bg-white/90 text-slate-700'}`}
                  style={isWishlisted ? { background: '#1e40af' } : {}}
                  onMouseEnter={e => { if (!isWishlisted) e.currentTarget.style.color = '#1d4ed8'; }}
                  onMouseLeave={e => { if (!isWishlisted) e.currentTarget.style.color = ''; }}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-white' : ''}`} />
                </button>
              </div>

              {/* Security badges */}
              <div className="grid grid-cols-3 gap-3 text-center text-xs font-semibold text-slate-600 pt-2">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-col items-center">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 mb-1" />
                  <span>100% Original</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-col items-center">
                  <Truck className="w-5 h-5 mb-1" style={{ color: '#1d4ed8' }} />
                  <span>Express Delivery</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-col items-center">
                  <RefreshCw className="w-5 h-5 text-blue-600 mb-1" />
                  <span>7-Day Return</span>
                </div>
              </div>
            </div>

            {/* Right: Info & Purchase Controls */}
            <div className="space-y-5 flex flex-col justify-between">
              <div>
                {/* Brand tag & SKU */}
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-extrabold px-3 py-1 rounded-full uppercase tracking-wider text-xs" style={{ background: '#eef2ff', color: '#1e3a8a' }}>
                    {product.brand}
                  </span>
                  <span className="text-slate-400 font-mono">SKU: {product.sku}</span>
                </div>

                {/* Title */}
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                  {product.name}
                </h1>

                {/* Rating & Stock */}
                <div className="flex items-center gap-4 mt-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-1">
                    <div className="flex text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-sm font-bold text-slate-900 ml-1">{product.rating}</span>
                    <span className="text-xs text-slate-400">({product.review_count} verified reviews)</span>
                  </div>
                  <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    ✓ In Stock (Pakistan Warehouse)
                  </span>
                </div>

                {/* Pricing Box */}
                <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-black" style={{ color: '#1d4ed8' }}>
                      Rs. {product.price.toLocaleString()}
                    </span>
                    {product.original_price > product.price && (
                      <span className="text-sm text-slate-400 line-through">
                        Rs. {product.original_price.toLocaleString()}
                      </span>
                    )}
                    {product.discount_percentage > 0 && (
                      <span className="font-extrabold text-xs px-2 py-0.5 rounded" style={{ background: '#eef2ff', color: '#1e3a8a' }}>
                        Save Rs. {(product.original_price - product.price).toLocaleString()}
                      </span>
                    )}
                  </div>

                  {/* BaadMay Tag */}
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 pt-1">
                    <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
                    <span>Pay in 3 monthly installments of <strong className="text-slate-900 font-black">Rs. {baadMayAmount.toLocaleString()}</strong> with BaadMay</span>
                  </div>
                </div>

                {/* Short description */}
                <p className="text-xs text-slate-600 mt-4 leading-relaxed font-medium">
                  {product.description}
                </p>

                {/* Quantity Controls */}
                <div className="mt-6 flex items-center gap-4">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Quantity:</span>
                  <div className="flex items-center border border-slate-300 rounded-xl bg-white">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3.5 py-1.5 font-bold text-slate-600 hover:bg-slate-100 rounded-l-xl"
                    >
                      -
                    </button>
                    <span className="px-4 py-1.5 text-sm font-extrabold text-slate-900">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3.5 py-1.5 font-bold text-slate-600 hover:bg-slate-100 rounded-r-xl"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <button
                  onClick={handleAdd}
                  className={`w-full py-4 rounded-2xl font-black text-sm transition flex items-center justify-center gap-2 shadow-lg text-white ${added ? 'bg-emerald-600' : ''}`}
                  style={!added ? { background: 'linear-gradient(135deg, #0A1628 0%, #1e40af 60%, #3b82f6 100%)', boxShadow: '0 8px 25px -4px rgba(30,64,175,0.4)' } : {}}
                  onMouseEnter={e => { if (!added) e.currentTarget.style.background = 'linear-gradient(135deg, #050e1a 0%, #1e3a8a 60%, #1d4ed8 100%)'; }}
                  onMouseLeave={e => { if (!added) e.currentTarget.style.background = 'linear-gradient(135deg, #0A1628 0%, #1e40af 60%, #3b82f6 100%)'; }}
                >
                  {added ? (
                    <>
                      <Check className="w-5 h-5" /> Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" /> Add to Cart (Rs. {(product.price * quantity).toLocaleString()})
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    onAddToCart(product, quantity);
                    onBuyNow();
                  }}
                  className="w-full py-3.5 rounded-2xl font-black text-sm bg-slate-900 hover:bg-slate-950 text-white transition shadow-md"
                >
                  ⚡ Buy Now (Instant Checkout)
                </button>
              </div>
            </div>
          </div>

          {/* Details Tabs */}
          <div className="mt-12 pt-8 border-t border-slate-200">
            <div className="flex border-b border-slate-200 gap-6">
              <button
                onClick={() => setActiveTab('description')}
                className={`pb-3 text-xs font-black uppercase tracking-wider border-b-2 transition ${activeTab === 'description' ? 'border-[#1e40af] text-[#1e40af]' : 'border-transparent text-slate-400 hover:text-slate-700'
                  }`}
              >
                Product Details
              </button>
              <button
                onClick={() => setActiveTab('usage')}
                className={`pb-3 text-xs font-black uppercase tracking-wider border-b-2 transition ${activeTab === 'usage' ? 'border-[#1e40af] text-[#1e40af]' : 'border-transparent text-slate-400 hover:text-slate-700'
                  }`}
              >
                How to Use
              </button>
              <button
                onClick={() => setActiveTab('shipping')}
                className={`pb-3 text-xs font-black uppercase tracking-wider border-b-2 transition ${activeTab === 'shipping' ? 'border-[#1e40af] text-[#1e40af]' : 'border-transparent text-slate-400 hover:text-slate-700'
                  }`}
              >
                Shipping &amp; Delivery
              </button>
            </div>

            <div className="py-6 text-xs text-slate-600 leading-relaxed font-medium">
              {activeTab === 'description' && (
                <div className="space-y-2">
                  <p>{product.description}</p>
                  <p>100% original product directly imported from authorized brand distributors. Dermatologically tested for optimal compatibility in Pakistan.</p>
                </div>
              )}
              {activeTab === 'usage' && (
                <p>Apply a small amount to clean skin morning and night. Massage gently until fully absorbed. Follow with moisturizer or sunscreen for daytime routine.</p>
              )}
              {activeTab === 'shipping' && (
                <p>Free Express Shipping across Pakistan on orders above Rs. 2,999! Standard delivery takes 2 to 4 business days via TCS Express with Cash on Delivery available nationwide.</p>
              )}
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div>
            <h3 className="text-xl font-black text-slate-900 mb-6">
              Customers Also Viewed in {product.category}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {relatedProducts.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={onAddToCart}
                  onOpenQuickView={onOpenQuickView}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={isWishlisted}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import CategoryGrid from './components/CategoryGrid';
import ProductCard from './components/ProductCard';
import BestSellersSection from './components/BestSellersSection';
import HotDealsSection from './components/HotDealsSection';
import BrandsSection from './components/BrandsSection';
import KBeautySection from './components/KBeautySection';
import CategoryPage from './components/CategoryPage';
import BrandPage from './components/BrandPage';
import BrandsDirectoryPage from './components/BrandsDirectoryPage';
import ProductDetailPage from './components/ProductDetailPage';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import AuthModal from './components/AuthModal';
import OrderTrackingModal from './components/OrderTrackingModal';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';

import { FALLBACK_PRODUCTS } from './data/fallbackProducts';
import DB_PRODUCTS from './data/dbProducts.json';
import { API_URL, apiEnabled } from './config';
import { Filter, SlidersHorizontal, Search, RefreshCw, X, Sparkles } from 'lucide-react';

export default function App() {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [loading, setLoading] = useState(true);

  // Navigation View State: 'home', 'category', 'brand', 'product', 'faq'
  const [viewMode, setViewMode] = useState('home');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeBrand, setActiveBrand] = useState('All');
  const [selectedProductPage, setSelectedProductPage] = useState(null);

  const [sortOption, setSortOption] = useState('default');
  const [priceRange, setPriceRange] = useState(10000);

  // Cart & Wishlist persistence
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('tg_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('tg_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('tg_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // Modal Controls
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [trackOpen, setTrackOpen] = useState(false);

  // Sync persistent states
  useEffect(() => {
    localStorage.setItem('tg_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('tg_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('tg_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('tg_user');
    }
  }, [user]);

  // Fetch products from Python REST API endpoint
  useEffect(() => {
    // Your products exported from MySQL (backend/export_products.py); the built-in list is a last resort.
    const offlineProducts = DB_PRODUCTS.length ? DB_PRODUCTS : FALLBACK_PRODUCTS;
    if (!apiEnabled) {
      setProducts(offlineProducts);
      setLoading(false);
      return;
    }
    setLoading(true);
    fetch(`${API_URL}/api/products`)
      .then((res) => res.json())
      .then((data) => {
        if (data.products && data.products.length > 0) {
          setProducts(data.products);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log('Backend API fallback engaged:', err);
        setProducts(offlineProducts);
        setLoading(false);
      });
  }, []);

  // Cart Actions
  const handleAddToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const handleUpdateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(productId);
    } else {
      setCart((prev) =>
        prev.map((item) => (item.id === productId ? { ...item, quantity: newQty } : item))
      );
    }
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist Actions
  const handleToggleWishlist = (product) => {
    setWishlist((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      return [...prev, product.id];
    });
  };

  // Dedicated Page Routing Handlers
  const handleNavigateHome = () => {
    setViewMode('home');
    setActiveCategory('All');
    setActiveBrand('All');
    setSelectedProductPage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (cat) => {
    if (cat === 'Best Sellers' || cat === 'Hot Deals') {
      setActiveCategory(cat);
      setActiveBrand('All');
      setViewMode('home');

      setTimeout(() => {
        document.getElementById('full-product-catalog')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);

      return;
    }

    if (cat === 'All') {
      handleNavigateHome();
      return;
    }

    if (cat === 'Brands') {
      setViewMode('all-brands');
      setActiveBrand('All');
      setActiveCategory('All');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setActiveCategory(cat);
    setActiveBrand('All');
    setViewMode('category');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBrand = (brandName) => {
    if (brandName === 'All') {
      handleNavigateHome();
      return;
    }
    if (brandName === 'Brands' || brandName === 'AllBrandsDirectory') {
      setViewMode('all-brands');
      setActiveBrand('All');
      setActiveCategory('All');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActiveBrand(brandName);
    setActiveCategory('All');
    setViewMode('brand');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProductDetailPage = (product) => {
    setSelectedProductPage(product);
    setViewMode('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Home Page Filtered catalog calculation
  let filteredProducts = products.filter((p) => {
    if (activeCategory === 'Wishlist') {
      return wishlist.includes(p.id);
    }
    if (activeCategory === 'Hot Deals') {
      return p.is_hot_deal || p.discount_percentage >= 20;
    }
    if (activeCategory === 'Best Sellers') {
      return p.is_bestseller;
    }
    if (activeCategory !== 'All') {
      const matchCat = p.category.toLowerCase() === activeCategory.toLowerCase();
      const matchSubcat = p.subcategory.toLowerCase() === activeCategory.toLowerCase();
      if (!matchCat && !matchSubcat) return false;
    }
    if (activeBrand !== 'All') {
      if (p.brand.toLowerCase() !== activeBrand.toLowerCase()) return false;
    }
    if (p.price > priceRange) return false;
    return true;
  });

  // Sort application
  if (sortOption === 'price_low') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortOption === 'price_high') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortOption === 'rating') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  }

  const cartTotalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Universal Navbar */}
      <Navbar
        cartCount={cartTotalItems}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenTrack={() => setTrackOpen(true)}
        onOpenFAQ={() => setViewMode('faq')}
        user={user}
        allProducts={products}
        onSelectCategory={handleSelectCategory}
        onSelectBrand={handleSelectBrand}
        onSelectProduct={handleOpenProductDetailPage}
        activeCategory={activeCategory}
      />

      {/* Main Multi-Page Router Area */}
      <main className="flex-1">
        {/* 1. DEDICATED CATEGORY PAGE (Skincare, K-Beauty, Makeup, Hair Care, Fragrance, etc.) */}
        {viewMode === 'category' && (
          <CategoryPage
            categoryName={activeCategory}
            products={products}
            onAddToCart={handleAddToCart}
            onOpenQuickView={handleOpenProductDetailPage}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlist}
            onNavigateHome={handleNavigateHome}
            onSelectBrand={handleSelectBrand}
          />
        )}

        {/* 2. DEDICATED BRAND PAGE */}
        {viewMode === 'brand' && (
          <BrandPage
            brandName={activeBrand}
            products={products}
            onAddToCart={handleAddToCart}
            onOpenQuickView={handleOpenProductDetailPage}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlist}
            onNavigateHome={handleNavigateHome}
            onSelectBrand={handleSelectBrand}
          />
        )}

        {/* 2B. DEDICATED ALL BRANDS DIRECTORY PAGE */}
        {viewMode === 'all-brands' && (
          <BrandsDirectoryPage
            onSelectBrand={handleSelectBrand}
            onNavigateHome={handleNavigateHome}
          />
        )}

        {/* 3. DEDICATED PRODUCT DETAIL PAGE */}
        {viewMode === 'product' && selectedProductPage && (
          <ProductDetailPage
            product={selectedProductPage}
            allProducts={products}
            onAddToCart={handleAddToCart}
            onBuyNow={() => setCheckoutOpen(true)}
            onToggleWishlist={handleToggleWishlist}
            isWishlisted={wishlist.includes(selectedProductPage.id)}
            onNavigateHome={handleNavigateHome}
            onSelectCategory={handleSelectCategory}
            onOpenQuickView={handleOpenProductDetailPage}
          />
        )}

        {/* 4. DEDICATED FAQ PAGE */}
        {viewMode === 'faq' && (
          <FAQSection onBackToStore={handleNavigateHome} />
        )}

        {/* 5. FULL HOMEPAGE STORE VIEW */}
        {viewMode === 'home' && (
          <>
            <HeroSlider onShopNow={() => window.scrollTo({ top: 600, behavior: 'smooth' })} />
            <CategoryGrid onSelectCategory={handleSelectCategory} activeCategory={activeCategory} />

            <BestSellersSection
              products={products}
              onAddToCart={handleAddToCart}
              onOpenQuickView={handleOpenProductDetailPage}
              onToggleWishlist={handleToggleWishlist}
              wishlistIds={wishlist}
              onViewAll={handleSelectCategory}
            />

            <HotDealsSection
              products={products}
              onAddToCart={handleAddToCart}
              onOpenQuickView={handleOpenProductDetailPage}
              onToggleWishlist={handleToggleWishlist}
              wishlistIds={wishlist}
            />

            <BrandsSection onSelectBrand={handleSelectBrand} activeBrand={activeBrand} />

            <KBeautySection
              products={products}
              onAddToCart={handleAddToCart}
              onOpenQuickView={handleOpenProductDetailPage}
              onToggleWishlist={handleToggleWishlist}
              wishlistIds={wishlist}
              onViewAll={handleSelectCategory}
            />

            {/* Full Homepage Catalog Grid */}
            <section id="full-product-catalog" className="py-12 bg-white border-t border-slate-100">
              <div className="max-w-7xl mx-auto px-4">
                {/* Header Info */}
                <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 mb-8 gap-4">
                  <div>
                    <span className="text-xs font-black text-blue-600 uppercase tracking-widest block">
                      Full Product Catalog ({products.length} Total Items)
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                      All Original Cosmetics &amp; Skincare
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Showing {filteredProducts.length} authentic products with instant TCS delivery across Pakistan.
                    </p>
                  </div>

                  {/* Filter Controls */}
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 text-xs">
                      <span className="font-bold text-slate-700">Max Price:</span>
                      <input
                        type="range"
                        min="500"
                        max="10000"
                        step="500"
                        value={priceRange}
                        onChange={(e) => setPriceRange(Number(e.target.value))}
                        className="w-24 accent-blue-600 cursor-pointer"
                      />
                      <span className="font-black text-blue-600">Rs. {priceRange.toLocaleString()}</span>
                    </div>

                    <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 text-xs">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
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
                  </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={handleAddToCart}
                      onOpenQuickView={handleOpenProductDetailPage}
                      onToggleWishlist={handleToggleWishlist}
                      isWishlisted={wishlist.includes(product.id)}
                    />
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenTrack={() => setTrackOpen(true)}
        onOpenFAQ={() => setViewMode('faq')}
      />

      {/* Modals & Drawers */}
      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={() => {
          setQuickViewProduct(null);
          setCheckoutOpen(true);
        }}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cart}
        onClearCart={handleClearCart}
      />

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onLoginSuccess={(userData) => setUser(userData)}
        user={user}
      />

      <OrderTrackingModal
        isOpen={trackOpen}
        onClose={() => setTrackOpen(false)}
      />
    </div>
  );
}

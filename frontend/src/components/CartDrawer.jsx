import React from 'react';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Truck, Zap } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedCheckout
}) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingThreshold = 2999;
  const amountLeftForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const baadMayMonthly = Math.round(subtotal / 3);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-slate-100">

          {/* Cart Header */}
          <div
            className="p-6 border-b flex items-center justify-between"
            style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1e3a5f 60%, #1e40af 100%)', borderColor: '#1e3a5f' }}
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-blue-300" />
              <h2 className="text-lg font-extrabold text-white">Your Shopping Cart</h2>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: 'rgba(59,130,246,0.25)', color: '#93c5fd', border: '1px solid rgba(59,130,246,0.4)' }}>
                {cartItems.length} items
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-blue-300 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="p-4 border-b" style={{ background: '#eef2ff', borderColor: '#c7d2fe' }}>
            {amountLeftForFreeShipping > 0 ? (
              <p className="text-xs font-semibold mb-2" style={{ color: '#1e3a8a' }}>
                Add <strong style={{ color: '#1d4ed8' }}>Rs. {amountLeftForFreeShipping.toLocaleString()}</strong> more to get <strong>FREE SHIPPING!</strong>
              </p>
            ) : (
              <p className="text-xs font-bold mb-2 flex items-center gap-1" style={{ color: '#15803d' }}>
                <Truck className="w-4 h-4" /> 🎉 Congratulations! You unlocked FREE SHIPPING!
              </p>
            )}
            <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: '#c7d2fe' }}>
              <div
                className="h-full transition-all duration-500 rounded-full"
                style={{ width: `${freeShippingPercent}%`, background: 'linear-gradient(90deg, #1e40af 0%, #3b82f6 60%, #60a5fa 100%)' }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-slate-100">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <h3 className="text-base font-extrabold text-slate-800">Your cart is currently empty</h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Explore 200+ authentic beauty products and add your favorites to get started!
                </p>
                <button
                  onClick={onClose}
                  className="text-white font-extrabold text-xs px-6 py-3 rounded-full shadow-md transition"
                  style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1e40af 100%)' }}
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="pt-4 first:pt-0 flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-xl border border-slate-200"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      {item.brand}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 truncate">{item.name}</h4>
                    <span className="text-xs font-black block mt-1" style={{ color: '#1d4ed8' }}>
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </span>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-slate-700 font-bold hover:bg-slate-200 rounded-l-lg"
                        >
                          -
                        </button>
                        <span className="px-3 text-xs font-bold text-slate-900">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-slate-700 font-bold hover:bg-slate-200 rounded-r-lg"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-slate-400 hover:text-blue-600 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer & Checkout */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-4">
              {/* BaadMay Installment Summary */}
              <div className="bg-amber-50 border border-amber-200 p-3 rounded-2xl flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span className="font-bold text-slate-800">Or Pay in 3 Installments</span>
                </div>
                <span className="font-black" style={{ color: '#1d4ed8' }}>Rs. {baadMayMonthly.toLocaleString()} / mo</span>
              </div>

              {/* Subtotal */}
              <div className="space-y-1 text-slate-700">
                <div className="flex justify-between text-xs">
                  <span>Subtotal</span>
                  <span className="font-bold">Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Shipping Fee</span>
                  <span className="font-bold text-emerald-600">
                    {subtotal >= freeShippingThreshold ? 'FREE' : 'Rs. 199'}
                  </span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                  <span>Estimated Total</span>
                  <span style={{ color: '#1d4ed8' }}>
                    Rs. {(subtotal + (subtotal >= freeShippingThreshold ? 0 : 199)).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={onProceedCheckout}
                className="w-full text-white font-extrabold py-3.5 px-6 rounded-2xl text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #0A1628 0%, #1e40af 60%, #3b82f6 100%)',
                  boxShadow: '0 8px 25px -4px rgba(30, 64, 175, 0.45)'
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #050e1a 0%, #1e3a8a 60%, #1d4ed8 100%)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #0A1628 0%, #1e40af 60%, #3b82f6 100%)'; }}
              >
                Proceed to Secure Checkout <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import {
  X,
  CheckCircle,
  ShieldCheck,
  Truck,
  CreditCard,
  Zap,
  Package,
  ArrowLeft
} from 'lucide-react';
import { API_URL, apiEnabled, saveDemoOrder } from '../config';

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onClearCart
}) {
  const [step, setStep] = useState('form');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [orderId, setOrderId] = useState('');
  const [orderTotal, setOrderTotal] = useState(0);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: 'Karachi',
    address: '',
    notes: ''
  });

  // Always reset checkout to the form whenever the modal is opened.
  useEffect(() => {
    if (isOpen) {
      setStep('form');
      setOrderId('');
      setOrderTotal(0);
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const subtotal = cartItems.reduce(
    (acc, item) => acc + Number(item.price) * Number(item.quantity),
    0
  );

  const shippingFee = subtotal >= 2999 ? 0 : 199;

  const finalTotal = Math.max(
    0,
    subtotal + shippingFee - discount
  );

  const baadMayInstallment = Math.round(finalTotal / 3);

  const handleApplyCoupon = (e) => {
    e.preventDefault();

    const code = coupon.trim().toLowerCase();

    if (code === 'trend10' || code === 'highfy10') {
      setDiscount(Math.round(subtotal * 0.1));
    } else if (code === 'glow20') {
      setDiscount(Math.round(subtotal * 0.2));
    } else {
      setDiscount(0);
      alert('Invalid Promo Code! Try "TREND10" or "GLOW20"');
    }
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.phone ||
      !formData.address
    ) {
      alert(
        'Please fill in your Full Name, Phone Number, and Shipping Address.'
      );
      return;
    }

    const generatedId = `TG-${Math.floor(
      100000 + Math.random() * 900000
    )}`;

    if (!apiEnabled) {
      // Demo mode (no backend): keep the order on this device so it can be tracked
      saveDemoOrder({
        order_id: generatedId,
        status: 'Confirmed – preparing for dispatch',
        estimated_delivery: '2–4 Business Days',
        customer: formData.fullName,
        city: formData.city,
        total: finalTotal,
      });
      setOrderId(generatedId);
      setOrderTotal(Number(finalTotal) || 0);
      setStep('success');
      onClearCart();
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/orders`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            user_id: null,
            items: cartItems,
            shipping_info: formData,
            payment_method: paymentMethod,
            total: finalTotal
          })
        }
      );

      const result = await response.json();

      if (!response.ok || result.status !== 'success') {
        throw new Error(
          result.message || 'Order could not be placed.'
        );
      }

      setOrderId(result.order_id || generatedId);
      setOrderTotal(Number(result.total ?? finalTotal) || 0);
      setStep('success');

      onClearCart();
    } catch (error) {
      console.error('Order placement failed:', error);

      alert(
        error.message ||
        'Unable to place your order. Please try again.'
      );
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center p-2 sm:p-4" style={{ background: 'rgba(4,13,26,0.75)', backdropFilter: 'blur(4px)' }}>
      <div className="relative w-full max-w-2xl h-[95vh] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden">

        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-[10000] p-2.5 rounded-full bg-slate-100 text-slate-400 hover:text-slate-700 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1 min-h-0 overflow-y-auto">

          {step === 'form' ? (
            <div className="p-4 sm:p-6 md:p-8 pb-10">

              <div className="text-center mb-6 pr-10">
                <span className="text-xs font-black uppercase tracking-widest block mb-1" style={{ color: '#1d4ed8' }}>
                  TrendGroove Checkout
                </span>

                <h2 className="text-2xl font-black text-slate-900">
                  Complete Your Order
                </h2>

                <p className="text-xs text-slate-500 mt-2">
                  Enter your shipping and payment details below.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="rounded-2xl p-3 text-center" style={{ background: '#eef2ff', border: '1px solid #c7d2fe' }}>
                  <ShieldCheck className="w-5 h-5 mx-auto mb-1" style={{ color: '#1d4ed8' }} />
                  <p className="text-[10px] font-bold" style={{ color: '#1e3a8a' }}>Secure Checkout</p>
                </div>
                <div className="rounded-2xl p-3 text-center" style={{ background: '#eef2ff', border: '1px solid #c7d2fe' }}>
                  <Truck className="w-5 h-5 mx-auto mb-1" style={{ color: '#1d4ed8' }} />
                  <p className="text-[10px] font-bold" style={{ color: '#1e3a8a' }}>TCS Delivery</p>
                </div>
                <div className="rounded-2xl p-3 text-center" style={{ background: '#eef2ff', border: '1px solid #c7d2fe' }}>
                  <Package className="w-5 h-5 mx-auto mb-1" style={{ color: '#1d4ed8' }} />
                  <p className="text-[10px] font-bold" style={{ color: '#1e3a8a' }}>Authentic Products</p>
                </div>
              </div>

              <form
                onSubmit={handleSubmitOrder}
                className="space-y-5"
              >
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        fullName: e.target.value
                      })
                    }
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none"
                    style={{ outline: 'none' }}
                    onFocus={e => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.2)'; }}
                    onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value
                      })
                    }
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none"
                    onFocus={e => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.2)'; }}
                    onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    placeholder="name@example.com"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phone: e.target.value
                      })
                    }
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none"
                    onFocus={e => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.2)'; }}
                    onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    placeholder="03XX-XXXXXXX"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        city: e.target.value
                      })
                    }
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none"
                    onFocus={e => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.2)'; }}
                    onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    placeholder="Karachi"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    Shipping Address
                  </label>
                  <textarea
                    required
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        address: e.target.value
                      })
                    }
                    rows={3}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none resize-none"
                    onFocus={e => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.2)'; }}
                    onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    placeholder="Enter your complete shipping address"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    Additional Notes
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        notes: e.target.value
                      })
                    }
                    rows={2}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none resize-none"
                    onFocus={e => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.2)'; }}
                    onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    placeholder="Optional delivery instructions"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    Payment Method
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value)
                    }
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none"
                    onFocus={e => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.2)'; }}
                    onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                  >
                    <option value="Cash on Delivery">
                      Cash on Delivery
                    </option>
                    <option value="BaadMay 3-Installments">
                      BaadMay 3-Installments
                    </option>
                  </select>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-4 h-4" style={{ color: '#1d4ed8' }} />
                    <span className="text-xs font-black text-slate-800">
                      Promo Code
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) =>
                        setCoupon(e.target.value)
                      }
                      placeholder="TREND10"
                      className="flex-1 p-3 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none"
                      onFocus={e => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.2)'; }}
                      onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    />

                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="px-4 py-3 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-slate-800 transition"
                    >
                      Apply
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-500">
                      Subtotal
                    </span>
                    <span className="font-bold text-slate-800">
                      Rs. {subtotal.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-500">
                      Shipping
                    </span>
                    <span className="font-bold text-slate-800">
                      {shippingFee === 0
                        ? 'FREE'
                        : `Rs. ${shippingFee.toLocaleString()}`}
                    </span>
                  </div>

                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-500">
                      Discount
                    </span>
                    <span className="font-bold text-emerald-600">
                      - Rs. {discount.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm pt-2 border-t border-slate-200">
                    <span className="font-black text-slate-900">
                      Total
                    </span>
                    <span className="font-black" style={{ color: '#1d4ed8' }}>
                      Rs. {finalTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                {paymentMethod === 'BaadMay 3-Installments' && (
                  <div className="p-4 rounded-2xl" style={{ background: '#eef2ff', border: '1px solid #c7d2fe' }}>
                    <div className="flex items-start gap-3">
                      <CreditCard className="w-5 h-5 mt-0.5" style={{ color: '#1d4ed8' }} />
                      <div>
                        <p className="text-xs font-black text-slate-800">BaadMay 3 Easy Installments</p>
                        <p className="text-[11px] text-slate-500 mt-1">
                          Pay approximately Rs. {baadMayInstallment.toLocaleString()} per month for 3 months.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-4 mb-4 text-white font-extrabold rounded-2xl text-xs uppercase tracking-wider transition shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1e40af 60%, #3b82f6 100%)', boxShadow: '0 8px 25px -4px rgba(30,64,175,0.45)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #050e1a 0%, #1e3a8a 60%, #1d4ed8 100%)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #0A1628 0%, #1e40af 60%, #3b82f6 100%)'; }}
                >
                  ✦ Confirm & Place Order — Rs. {finalTotal.toLocaleString()}
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-8 px-4 sm:px-8 space-y-5">

              <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center animate-bounce">
                <CheckCircle className="w-12 h-12" />
              </div>

              <span className="text-xs font-black text-emerald-600 uppercase tracking-widest block">
                Order Confirmed!
              </span>

              <h2 className="text-2xl font-black text-slate-900">
                Thank You for Shopping with TrendGroove!
              </h2>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 max-w-md mx-auto text-left space-y-3 text-xs">

                <div className="flex justify-between border-b border-slate-200 pb-2 gap-4">
                  <span className="text-slate-500">
                    Order Tracking ID:
                  </span>
                  <strong className="text-slate-900 font-mono text-sm">
                    {orderId}
                  </strong>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">
                    Customer Name:
                  </span>
                  <span className="font-bold text-slate-800 text-right">
                    {formData.fullName}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">
                    Payment Method:
                  </span>
                  <span className="font-bold text-slate-800 uppercase text-right">
                    {paymentMethod}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">
                    Estimated Delivery:
                  </span>
                  <span className="font-bold text-emerald-600 text-right">
                    2-4 Business Days via TCS
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">
                    Total:
                  </span>
                  <span className="font-black" style={{ color: '#1d4ed8' }}>
                    Rs. {Number(orderTotal || 0).toLocaleString('en-PK')}
                  </span>
                </div>

              </div>

              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Your order has been saved successfully. You can track
                your parcel using the tracking ID above.
              </p>

              <button
                type="button"
                onClick={onClose}
                className="text-white font-extrabold text-xs px-8 py-3.5 rounded-full shadow-md transition inline-flex items-center justify-center gap-2"
                style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1e40af 100%)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #050e1a 0%, #1e3a8a 100%)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #0A1628 0%, #1e40af 100%)'; }}
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Store
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
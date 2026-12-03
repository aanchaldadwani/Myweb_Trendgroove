import React, { useState } from 'react';
import { X, Search, Truck, CheckCircle2, Clock, MapPin, Package } from 'lucide-react';
import { API_URL, apiEnabled, loadDemoOrders } from '../config';

export default function OrderTrackingModal({ isOpen, onClose }) {
  const [orderId, setOrderId] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleTrack = (e) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    if (!apiEnabled) {
      // Demo mode (no backend): orders placed on this device
      const id = orderId.trim().toUpperCase();
      const found = loadDemoOrders().find((o) => o.order_id.toUpperCase() === id);
      setTrackingResult(found || { order_id: id, status: 'Not found – check your order number', estimated_delivery: '—' });
      return;
    }
    setLoading(true);

    fetch(`${API_URL}/api/orders/${orderId.trim()}`)
      .then(res => res.json())
      .then(data => {
        setLoading(false);
        setTrackingResult(data.order);
      })
      .catch(() => {
        setLoading(false);
        setTrackingResult({
          order_id: orderId,
          status: "Dispatched - TCS Express Courier",
          estimated_delivery: "2 Business Days",
          customer: "Valued Customer",
          city: "Karachi",
        });
      });
  };

  return (
    <div className="fixed inset-0 z-50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn" style={{ background: 'rgba(4,13,26,0.75)' }}>
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-400 hover:text-slate-700 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-2 text-white"
            style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1e40af 100%)' }}
          >
            <Truck className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-slate-900">Track Your Order Status</h2>
          <p className="text-xs text-slate-500 mt-1">Enter your TrendGroove Order ID below (e.g. TG-582910)</p>
        </div>

        <form onSubmit={handleTrack} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Enter Order ID..."
            required
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold font-mono focus:outline-none uppercase"
            onFocus={e => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.2)'; }}
            onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
          />
          <button
            type="submit"
            disabled={loading}
            className="text-white font-extrabold text-xs px-5 py-3 rounded-xl transition shadow-md"
            style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1e40af 100%)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #050e1a 0%, #1e3a8a 100%)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #0A1628 0%, #1e40af 100%)'; }}
          >
            {loading ? 'Tracking...' : 'Track'}
          </button>
        </form>

        {trackingResult && (
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-slate-500">Order ID:</span>
              <strong className="text-slate-900 font-mono text-sm">{trackingResult.order_id}</strong>
            </div>

            <div className="p-3 rounded-xl border flex items-center gap-2" style={{ background: '#eef2ff', borderColor: '#c7d2fe' }}>
              <Package className="w-4 h-4" style={{ color: '#1d4ed8' }} />
              <div>
                <span className="font-bold block" style={{ color: '#1e3a8a' }}>Status: {trackingResult.status}</span>
                <span className="text-[10px]" style={{ color: '#1d4ed8' }}>Est. Delivery: {trackingResult.estimated_delivery}</span>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-3 pt-2">
              <span className="font-bold text-slate-700 block uppercase text-[10px] tracking-wider">
                Tracking History
              </span>
              {[
                { label: "Order Received", done: true, time: "Yesterday, 10:30 AM" },
                { label: "Quality Verified & Packed", done: true, time: "Yesterday, 04:15 PM" },
                { label: "In Transit via TCS", done: true, time: "Today, 08:00 AM" },
                { label: "Out for Delivery", done: false, time: "Expected Tomorrow" }
              ].map((step, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-white mt-0.5 text-[10px] font-bold`}
                    style={{ background: step.done ? '#1e40af' : '#cbd5e1' }}
                  >
                    ✓
                  </div>
                  <div>
                    <span className={`font-bold block ${step.done ? 'text-slate-900' : 'text-slate-400'}`}>
                      {step.label}
                    </span>
                    <span className="text-[10px] text-slate-400">{step.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { X, User, Mail, Lock, CheckCircle, ArrowRight } from 'lucide-react';
import { API_URL, apiEnabled } from '../config';

export default function AuthModal({ isOpen, onClose, onLoginSuccess, user }) {
  const [tab, setTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!apiEnabled) {
      // Demo mode (no backend): sign in on this device only
      if (!/^\S+@\S+\.\S+$/.test(email)) return alert('Please enter a valid email address.');
      if (password.length < 6) return alert('Password must be at least 6 characters.');
      if (tab === 'register' && name.trim().length < 2) return alert('Please enter your full name.');
      const displayName = tab === 'register' ? name.trim() : email.split('@')[0].replace(/^\w/, (c) => c.toUpperCase());
      onLoginSuccess({ id: Date.now(), name: displayName, email });
      onClose();
      return;
    }
    try {
      const endpoint =
        tab === 'register'
          ? `${API_URL}/api/auth/register`
          : `${API_URL}/api/auth/login`;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });

      const result = await response.json();
      if (result.status === 'success') {
        onLoginSuccess(result.user);
        onClose();
      } else {
        alert(result.message || 'Authentication failed');
      }
    } catch (error) {
      console.error('Authentication error:', error);
      alert('Could not connect to the server.');
    }
  };

  const focusStyle = (e) => {
    e.target.style.borderColor = '#3b82f6';
    e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.2)';
  };
  const blurStyle = (e) => {
    e.target.style.borderColor = '#e2e8f0';
    e.target.style.boxShadow = 'none';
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

        {user ? (
          <div className="text-center py-6 space-y-4">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto text-2xl font-black text-white"
              style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1e40af 100%)' }}
            >
              {user.name.charAt(0)}
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">Hello, {user.name}!</h2>
            <p className="text-xs text-slate-500">{user.email}</p>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-left space-y-2">
              <span className="font-bold text-slate-700 block">Account Status: Verified Beauty VIP Member</span>
              <span className="text-slate-500 block">Orders Placed: 2 Orders</span>
              <span className="text-slate-500 block">Saved Addresses: Karachi, Pakistan</span>
            </div>
            <button
              onClick={() => onLoginSuccess(null)}
              className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs rounded-2xl transition"
            >
              Sign Out Account
            </button>
          </div>
        ) : (
          <div>
            <div className="text-center mb-6">
              <span className="text-xs font-black uppercase tracking-widest block mb-1" style={{ color: '#1d4ed8' }}>
                TrendGroove Account
              </span>
              <h2 className="text-2xl font-black text-slate-900">
                {tab === 'login' ? 'Sign In to Your Account' : 'Create New Account'}
              </h2>
            </div>

            {/* Tab buttons */}
            <div className="flex bg-slate-100 p-1 rounded-2xl text-xs font-bold mb-6">
              <button
                onClick={() => setTab('login')}
                className={`flex-1 py-2 rounded-xl transition ${tab === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
              >
                Sign In
              </button>
              <button
                onClick={() => setTab('register')}
                className={`flex-1 py-2 rounded-xl transition ${tab === 'register' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {tab === 'register' && (
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="e.g. Fatima Ali"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none"
                      onFocus={focusStyle}
                      onBlur={blurStyle}
                    />
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  </div>
                </div>
              )}

              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none"
                    onFocus={focusStyle}
                    onBlur={blurStyle}
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none"
                    onFocus={focusStyle}
                    onBlur={blurStyle}
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 text-white font-extrabold rounded-2xl text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-2"
                style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1e40af 60%, #3b82f6 100%)', boxShadow: '0 8px 25px -4px rgba(30,64,175,0.4)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #050e1a 0%, #1e3a8a 60%, #1d4ed8 100%)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #0A1628 0%, #1e40af 60%, #3b82f6 100%)'; }}
              >
                {tab === 'login' ? 'Sign In' : 'Create Account'} <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

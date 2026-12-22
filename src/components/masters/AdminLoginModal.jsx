import React, { useEffect, useState } from 'react';
import { Lock, X, AlertCircle } from 'lucide-react';
import { loginAdmin } from '../../api/mastersApi';

export function AdminLoginModal({ open, onClose, onAuthenticated }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    setError('');
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter your administrator email and password.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await loginAdmin(email.trim(), password);
      setPassword('');
      onAuthenticated(data.user);
      onClose();
    } catch (err) {
      setError(err.message || 'Sign in failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101C2C]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-[#101C2C] border border-[#8FA8C3]/35 shadow-2xl overflow-hidden text-[#F4F6F8]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#C7D0DA]/15">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1C3048] border border-[#8FA8C3]/40 flex items-center justify-center text-[#8FA8C3]">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 id="admin-login-title" className="font-display text-lg font-bold text-[#F4F6F8]">
                Admin Sign In
              </h3>
              <p className="text-xs text-[#C7D0DA]/80">Manage Master&apos;s Activities Archive</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="p-2 rounded-xl text-[#C7D0DA] hover:text-[#F4F6F8] hover:bg-[#1C3048] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#1C3048] border border-[#8FA8C3]/50 text-xs text-[#F4F6F8]">
              <AlertCircle className="w-4 h-4 text-[#8FA8C3] shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-ui uppercase tracking-wider text-[#C7D0DA] mb-1.5"
            >
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@kap-portfolio.local"
              className="w-full px-4 py-2.5 rounded-xl bg-[#1C3048] border border-[#C7D0DA]/25 text-sm text-[#F4F6F8] placeholder:text-[#8FA8C3]/60 focus:outline-none focus:border-[#8FA8C3] focus:ring-2 focus:ring-[#8FA8C3]/25"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-ui uppercase tracking-wider text-[#C7D0DA] mb-1.5"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter administrator password"
              className="w-full px-4 py-2.5 rounded-xl bg-[#1C3048] border border-[#C7D0DA]/25 text-sm text-[#F4F6F8] placeholder:text-[#8FA8C3]/60 focus:outline-none focus:border-[#8FA8C3] focus:ring-2 focus:ring-[#8FA8C3]/25"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full btn-steel btn-steel-dark py-3 rounded-xl text-sm font-semibold disabled:opacity-60 cursor-pointer"
          >
            {submitting ? 'Signing in...' : 'Sign In as Administrator'}
          </button>

          <p className="text-[11px] text-[#C7D0DA]/70 leading-relaxed text-center">
            Public visitors can browse all published activities. Only authenticated administrators
            can upload, edit, or delete entries.
          </p>
        </form>
      </div>
    </div>
  );
}

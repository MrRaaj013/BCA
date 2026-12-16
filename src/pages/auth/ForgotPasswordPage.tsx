import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, KeyRound, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { AuthLayout } from '@/layouts/AuthLayout';

export const ForgotPasswordPage: React.FC = () => {
  const { requestPasswordReset } = useAuth();
  const [identifier, setIdentifier] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (!identifier.trim()) {
      setFeedback({ ok: false, message: 'Please enter your registered email or enrollment ID.' });
      return;
    }
    setSubmitting(true);
    const res = await requestPasswordReset(identifier);
    setSubmitting(false);
    setFeedback(res);
  };

  return (
    <AuthLayout>
      <div className="glass-card neon-border-blue rounded-3xl p-6 sm:p-8">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Login
        </Link>

        <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-500/30 bg-sky-500/15 text-sky-300">
          <KeyRound className="h-6 w-6" />
        </div>

        <h2 className="mt-4 font-display text-2xl font-bold text-white">Reset Password</h2>
        <p className="mt-1 text-xs text-zinc-400">
          Enter your SU College email or enrollment ID to request a password reset.
        </p>

        {feedback && (
          <div
            role="status"
            className={`mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs ${
              feedback.ok
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-rose-500/40 bg-rose-500/10 text-rose-300'
            }`}
          >
            {feedback.ok && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}
            <span>{feedback.message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="reset-id" className="mb-1.5 block text-xs font-medium text-zinc-300">
              Email / Enrollment ID
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="reset-id"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Enter your email or enrollment no."
                className="input-glass pl-10"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="neon-btn-primary w-full rounded-xl py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          >
            {submitting ? 'Sending Request...' : 'Send Reset Request'}
          </button>
        </form>
      </div>
    </AuthLayout>
  );
};

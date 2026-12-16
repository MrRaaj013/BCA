import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, Mail, Sparkles } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { AuthLayout } from '@/layouts/AuthLayout';

export const LoginPage: React.FC = () => {
  const { login, isDemoMode } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? '/dashboard';

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!identifier.trim()) {
      setError('Please enter your Email or Enrollment Number.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    const res = await login(identifier, password, rememberMe);
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error ?? 'Unable to sign in.');
      return;
    }

    navigate(from === '/login' ? '/dashboard' : from, { replace: true });
  };

  const fillDemo = (id: string, pass: string) => {
    setIdentifier(id);
    setPassword(pass);
    setError(null);
  };

  return (
    <AuthLayout>
      <div className="glass-card neon-border-purple rounded-3xl p-6 sm:p-8">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold text-white">Welcome Back</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Login to access your SU College BCA student portal
          </p>
        </div>

        {isDemoMode && (
          <div className="mt-5 rounded-2xl border border-sky-500/30 bg-sky-500/10 p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Demo Login Mode Active (Local Persistence)</span>
            </div>
            <p className="mt-1 text-[11px] text-zinc-300">
              Click a role below to auto-fill sample credentials:
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => fillDemo('SUC-BCA-2024-1256', 'student123')}
                className="rounded-lg border border-purple-500/40 bg-purple-500/20 px-2.5 py-1 text-[11px] font-medium text-purple-200 hover:bg-purple-500/30"
              >
                Demo Student
              </button>
              <button
                type="button"
                onClick={() => fillDemo('TCH-BCA-001', 'teacher123')}
                className="rounded-lg border border-sky-500/40 bg-sky-500/20 px-2.5 py-1 text-[11px] font-medium text-sky-200 hover:bg-sky-500/30"
              >
                Teacher (TCH-BCA-001)
              </button>
              <button
                type="button"
                onClick={() => fillDemo('admin@sucollege.demo', 'admin123')}
                className="rounded-lg border border-emerald-500/40 bg-emerald-500/20 px-2.5 py-1 text-[11px] font-medium text-emerald-200 hover:bg-emerald-500/30"
              >
                Admin (admin@sucollege.demo)
              </button>
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          <div>
            <label htmlFor="login-identifier" className="mb-1.5 block text-xs font-medium text-zinc-300">
              Email / Enrollment No.
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="login-identifier"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Enter your email or enrollment no."
                className="input-glass pl-10"
                autoComplete="username"
              />
            </div>
          </div>

          <div>
            <label htmlFor="login-password" className="mb-1.5 block text-xs font-medium text-zinc-300">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="input-glass pl-10 pr-10"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex cursor-pointer items-center gap-2 text-zinc-300">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-white/20 bg-white/5 text-purple-500 focus:ring-purple-500"
              />
              <span>Remember me</span>
            </label>
            <Link to="/forgot-password" className="font-medium text-purple-300 hover:text-purple-200">
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="neon-btn-primary flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          >
            <span>{submitting ? 'Signing in...' : 'Login'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 flex items-center gap-3 text-xs text-zinc-500">
          <span className="h-px flex-1 bg-white/10" />
          <span>OR</span>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <p className="mt-4 text-center text-xs text-zinc-400">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-semibold text-purple-300 hover:text-purple-200">
            Create Account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

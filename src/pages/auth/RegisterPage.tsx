import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Hash, Lock, Mail, User, UserPlus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { AuthLayout } from '@/layouts/AuthLayout';
import { AcademicYear } from '@/types';

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [enrollmentNo, setEnrollmentNo] = useState('');
  const [academicYear, setAcademicYear] = useState<AcademicYear>('1st Year');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 3) {
      setError('Please enter your full name (at least 3 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (enrollmentNo.trim().length < 5) {
      setError('Please enter a valid Enrollment Number (e.g. SUC-BCA-2026-001).');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    const res = await register({ fullName, email, enrollmentNo, academicYear, password });
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error ?? 'Registration failed.');
      return;
    }

    navigate('/dashboard', { replace: true });
  };

  return (
    <AuthLayout>
      <div className="glass-card neon-border-purple rounded-3xl p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Login
          </Link>
          <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-purple-300">
            Student Sign Up
          </span>
        </div>

        <h2 className="mt-4 font-display text-2xl font-bold text-white">Create Student Account</h2>
        <p className="mt-1 text-xs text-zinc-400">
          Register your BCA student profile to access notes, attendance & community tools.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5" noValidate>
          <div>
            <label htmlFor="reg-name" className="mb-1 block text-xs font-medium text-zinc-300">
              Full Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="reg-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Rahul Kumar"
                className="input-glass pl-10"
              />
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-enroll" className="mb-1 block text-xs font-medium text-zinc-300">
                Enrollment No.
              </label>
              <div className="relative">
                <Hash className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  id="reg-enroll"
                  type="text"
                  value={enrollmentNo}
                  onChange={(e) => setEnrollmentNo(e.target.value)}
                  placeholder="SUC-BCA-2026-014"
                  className="input-glass pl-10"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-year" className="mb-1 block text-xs font-medium text-zinc-300">
                Academic Year
              </label>
              <select
                id="reg-year"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value as AcademicYear)}
                className="input-glass bg-[#0d0d17]"
              >
                <option value="1st Year">BCA 1st Year</option>
                <option value="2nd Year">BCA 2nd Year</option>
                <option value="3rd Year">BCA 3rd Year</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="reg-email" className="mb-1 block text-xs font-medium text-zinc-300">
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@sucollege.edu"
                className="input-glass pl-10"
              />
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-pass" className="mb-1 block text-xs font-medium text-zinc-300">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  id="reg-pass"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="input-glass pl-10 pr-9"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="reg-confirm" className="mb-1 block text-xs font-medium text-zinc-300">
                Confirm Password
              </label>
              <input
                id="reg-confirm"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="input-glass"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="neon-btn-primary mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          >
            <UserPlus className="h-4 w-4" />
            <span>{submitting ? 'Creating Account...' : 'Create Account'}</span>
          </button>
        </form>
      </div>
    </AuthLayout>
  );
};

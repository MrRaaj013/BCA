import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Database, RotateCcw, Settings, ShieldCheck } from 'lucide-react';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { useAuth } from '@/context/AuthContext';
import { usePortal } from '@/context/PortalContext';
import { useSmartBack } from '@/hooks/useSmartBack';

export const SettingsPage: React.FC = () => {
  const { isDemoMode } = useAuth();
  const { resetDemoData } = usePortal();
  const goBack = useSmartBack('/dashboard');

  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleReset = () => {
    resetDemoData();
    setConfirmReset(false);
    setResetDone(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div className="glass-card neon-border-blue rounded-3xl p-6">
        <button
          type="button"
          onClick={goBack}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </button>

        <div className="mt-4 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-500/30 bg-sky-500/15 text-sky-300">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Portal Settings</h1>
            <p className="text-xs text-zinc-400">
              Environment status, accessibility, and local demo persistence controls.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="glass-card rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-purple-400" />
            <h2 className="font-display text-base font-semibold text-white">
              Backend & Storage Mode
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-zinc-300">
            Current Mode:{' '}
            <span className="font-semibold text-sky-300">
              {isDemoMode ? 'Demo Mode (Local Browser Persistence)' : 'Supabase Live Mode'}
            </span>
          </p>
          <p className="text-xs text-zinc-400">
            To enable real Supabase Auth, PostgreSQL tables, and Storage buckets, configure{' '}
            <code className="rounded bg-white/10 px-1 py-0.5 text-zinc-200">VITE_SUPABASE_URL</code>{' '}
            and{' '}
            <code className="rounded bg-white/10 px-1 py-0.5 text-zinc-200">
              VITE_SUPABASE_ANON_KEY
            </code>{' '}
            in your <code className="rounded bg-white/10 px-1 py-0.5 text-zinc-200">.env</code> file.
          </p>
        </section>

        <section className="glass-card rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <h2 className="font-display text-base font-semibold text-white">
              Performance & Accessibility
            </h2>
          </div>
          <p className="text-xs text-zinc-300">
            Reduced Motion Preference:{' '}
            <span className="font-semibold text-purple-300">
              {prefersReducedMotion ? 'Enabled (Animations Paused)' : 'Standard (GPU-light CSS Clouds)'}
            </span>
          </p>
          <p className="text-xs text-zinc-400">
            The portal uses lightweight CSS gradients instead of WebGL/3D rendering to stay smooth on
            integrated graphics.
          </p>
        </section>
      </div>

      <section className="glass-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-semibold text-white">Reset Demo Data</h2>
          <p className="text-xs text-zinc-400">
            Restore initial sample notices, materials, attendance, projects, and team profiles.
          </p>
          {resetDone && (
            <p className="mt-1 text-xs font-medium text-emerald-400">
              Demo data has been restored to defaults.
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setConfirmReset(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/25"
        >
          <RotateCcw className="h-4 w-4" />
          Reset Demo State
        </button>
      </section>

      <ConfirmDialog
        open={confirmReset}
        title="Reset all local demo data?"
        description="This will restore all notices, uploaded files, attendance edits, and team profile changes back to the initial demo defaults."
        confirmLabel="Reset Now"
        danger
        onConfirm={handleReset}
        onCancel={() => setConfirmReset(false)}
      />
    </motion.div>
  );
};

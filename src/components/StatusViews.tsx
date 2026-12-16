import React from 'react';
import { AlertCircle, Inbox, Loader2 } from 'lucide-react';

export const LoadingState: React.FC<{ label?: string }> = ({ label = 'Loading portal data...' }) => (
  <div className="glass-card flex flex-col items-center justify-center rounded-2xl p-10 text-center">
    <Loader2 className="h-8 w-8 animate-spin text-purple-400" />
    <p className="mt-3 text-sm text-zinc-300">{label}</p>
  </div>
);

export const EmptyState: React.FC<{
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ title, description, action }) => (
  <div className="glass-card flex flex-col items-center justify-center rounded-2xl p-10 text-center">
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-400">
      <Inbox className="h-6 w-6" />
    </div>
    <h3 className="mt-4 text-base font-semibold text-white">{title}</h3>
    <p className="mt-1.5 max-w-md text-sm text-zinc-400">{description}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export const ErrorState: React.FC<{
  message: string;
  onRetry?: () => void;
}> = ({ message, onRetry }) => (
  <div className="glass-card border-rose-500/30 flex flex-col items-center justify-center rounded-2xl p-8 text-center">
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-400">
      <AlertCircle className="h-6 w-6" />
    </div>
    <h3 className="mt-3 text-base font-semibold text-white">Something went wrong</h3>
    <p className="mt-1 text-sm text-zinc-400">{message}</p>
    {onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
      >
        Try Again
      </button>
    )}
  </div>
);

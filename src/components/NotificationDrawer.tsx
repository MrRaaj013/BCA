import React from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePortal } from '@/context/PortalContext';

interface NotificationDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({ open, onClose }) => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = usePortal();
  const navigate = useNavigate();

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} aria-hidden="true" />
      <div className="glass-card neon-border-purple absolute right-0 top-12 z-50 w-80 sm:w-96 rounded-2xl p-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-purple-400" />
            <span className="text-sm font-semibold text-white">Notifications</span>
          </div>
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="inline-flex items-center gap-1 text-xs font-medium text-purple-300 hover:text-purple-200"
          >
            <CheckCheck className="h-3.5 w-3.5" />
            Mark all read
          </button>
        </div>

        <div className="mt-3 max-h-72 space-y-2 overflow-y-auto pr-1">
          {notifications.length === 0 ? (
            <p className="py-6 text-center text-xs text-zinc-400">No notifications yet.</p>
          ) : (
            notifications.map((notif) => (
              <button
                key={notif.id}
                type="button"
                onClick={() => {
                  markNotificationRead(notif.id);
                  onClose();
                  navigate(notif.linkTo);
                }}
                className={`w-full rounded-xl border p-3 text-left transition ${
                  notif.read
                    ? 'border-white/5 bg-white/[0.02] text-zinc-400'
                    : 'border-purple-500/30 bg-purple-500/10 text-zinc-100'
                } hover:border-purple-400/50`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-white">{notif.title}</span>
                  <span className="shrink-0 text-[10px] text-zinc-400">{notif.timeAgo}</span>
                </div>
                <p className="mt-1 text-xs text-zinc-400 line-clamp-2">{notif.message}</p>
              </button>
            ))
          )}
        </div>
      </div>
    </>
  );
};

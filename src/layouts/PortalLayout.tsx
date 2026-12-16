import React, { useState } from 'react';
import {
  Bell,
  BookOpen,
  Building2,
  CalendarCheck,
  FileText,
  FolderKanban,
  GraduationCap,
  Home,
  LogOut,
  Megaphone,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  UploadCloud,
  User,
  Users,
  X,
} from 'lucide-react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import novaCrest from '@/assets/nova-crest.svg';
import { CloudBackdrop } from '@/components/CloudBackdrop';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { NotificationDrawer } from '@/components/NotificationDrawer';
import { useAuth } from '@/context/AuthContext';
import { usePortal } from '@/context/PortalContext';
import { COLLEGE_INFO_CONFIG } from '@/data/teamConfig';

export const PortalLayout: React.FC = () => {
  const { user, logout, isDemoMode } = useAuth();
  const { notifications } = usePortal();
  const navigate = useNavigate();

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');

  const unreadCount = notifications.filter((n) => !n.read).length;
  const isStaff = user?.role === 'admin' || user?.role === 'teacher';

  const sidebarLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: Home },
    { to: '/academics', label: 'Academic Center', icon: GraduationCap },
    { to: '/academics/syllabus', label: 'Syllabus', icon: BookOpen },
    { to: '/academics/attendance', label: 'Attendance', icon: CalendarCheck },
    { to: '/academics/register', label: '1–60 Register', icon: CalendarCheck },
    { to: '/academics/notes', label: 'Study Notes', icon: FileText },
    { to: '/community/notices', label: 'Notices', icon: Megaphone },
    { to: '/community/portfolio', label: 'Portfolio', icon: FolderKanban },
    { to: '/community/sharing', label: 'Share Notes', icon: UploadCloud },
    { to: '/community/directory', label: 'Directory', icon: Users },
    { to: '/college', label: 'College & Team', icon: Building2 },
  ];

  const topNavLinks = [
    { to: '/dashboard', label: 'Home', icon: Home },
    { to: '/academics/syllabus', label: 'Syllabus', icon: BookOpen },
    { to: '/academics/attendance', label: 'Attendance', icon: CalendarCheck },
    { to: '/academics/notes', label: 'Notes', icon: FileText },
    { to: '/community/notices', label: 'Notices', icon: Megaphone },
    { to: '/community/portfolio', label: 'Portfolio', icon: FolderKanban },
    { to: '/community/sharing', label: 'Share Notes', icon: UploadCloud },
  ];

  const bottomNavLinks = [
    { to: '/dashboard', label: 'Home', icon: Home },
    { to: '/academics', label: 'Academics', icon: GraduationCap },
    { to: '/community', label: 'Community', icon: Users },
    { to: '/college', label: 'College', icon: Building2 },
    { to: '/profile', label: 'Profile', icon: User },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = quickSearch.trim();
    navigate(query ? `/academics/notes?q=${encodeURIComponent(query)}` : '/academics/notes');
  };

  const handleConfirmLogout = async () => {
    setLogoutOpen(false);
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <CloudBackdrop />

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07070d]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 lg:px-6">
          {/* Left: Mobile Menu + Brand */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="rounded-xl border border-white/10 bg-white/5 p-2 text-zinc-200 hover:bg-white/10 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link to="/dashboard" className="flex items-center gap-2.5">
              <img src={novaCrest} alt="NOVA Crest" className="h-9 w-9" />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-base font-bold tracking-wider text-white">
                    {COLLEGE_INFO_CONFIG.portalName}
                  </span>
                  <span className="rounded-md bg-purple-500/20 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-purple-300 border border-purple-500/30">
                    {COLLEGE_INFO_CONFIG.editionName}
                  </span>
                </div>
                <p className="text-[10px] font-medium tracking-wider text-zinc-400">
                  SU COLLEGE BCA
                </p>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Quick Links */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Top navigation">
            {topNavLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/dashboard'}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                      isActive
                        ? 'bg-purple-500/20 text-white border border-purple-500/40 shadow-[0_0_16px_rgba(139,92,246,0.25)]'
                        : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Search + Demo Badge + Notifications + Profile */}
          <div className="flex items-center gap-2.5">
            <form onSubmit={handleSearchSubmit} className="hidden md:flex relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <input
                type="search"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="Search notes..."
                aria-label="Search notes"
                className="w-44 rounded-xl border border-white/10 bg-white/[0.04] py-1.5 pl-8 pr-3 text-xs text-zinc-200 placeholder:text-zinc-500 focus:border-purple-500/60 focus:outline-none lg:w-56"
              />
            </form>

            {isDemoMode && (
              <span className="hidden sm:inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                Demo Mode
              </span>
            )}

            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                className="relative rounded-xl border border-white/10 bg-white/5 p-2 text-zinc-300 transition hover:bg-white/10 hover:text-white"
                aria-label="Toggle notifications"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-purple-500 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>
              <NotificationDrawer open={notifOpen} onClose={() => setNotifOpen(false)} />
            </div>

            <Link
              to="/profile"
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 transition hover:border-purple-500/40 hover:bg-white/10"
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 text-xs font-bold text-white">
                {user?.fullName?.charAt(0) ?? 'S'}
              </div>
              <span className="hidden sm:inline text-xs font-medium text-zinc-200 max-w-[100px] truncate">
                {user?.fullName}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Shell */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-6 px-4 py-6 pb-24 lg:px-6 lg:pb-8">
        {/* Desktop Left Sidebar */}
        <aside className="hidden lg:flex w-64 shrink-0 flex-col gap-4">
          <div className="glass-card sticky top-22 rounded-2xl p-4 flex flex-col gap-4">
            {/* Student Summary */}
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 text-base font-bold text-white shadow-neon-purple">
                  {user?.fullName?.charAt(0) ?? 'S'}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">{user?.fullName}</p>
                  <p className="truncate text-xs text-purple-300">
                    BCA – {user?.academicYear}
                  </p>
                  <span className="mt-1 inline-block rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-300">
                    {user?.role}
                  </span>
                </div>
              </div>
            </div>

            {/* Sidebar Links */}
            <div className="space-y-1">
              <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                Quick Links
              </p>
              {sidebarLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/dashboard' || item.to === '/academics' || item.to === '/college'}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
                        isActive
                          ? 'bg-gradient-to-r from-purple-600/80 to-indigo-600/70 text-white shadow-neon-purple'
                          : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}

              {isStaff && (
                <NavLink
                  to="/admin"
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'bg-gradient-to-r from-sky-600/80 to-purple-600/70 text-white shadow-neon-blue'
                        : 'text-sky-300 hover:bg-sky-500/10'
                    }`
                  }
                >
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>Admin Dashboard</span>
                </NavLink>
              )}
            </div>

            <div className="border-t border-white/10 pt-3 space-y-1">
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100'
                  }`
                }
              >
                <User className="h-4 w-4" />
                <span>My Profile</span>
              </NavLink>
              <NavLink
                to="/settings"
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100'
                  }`
                }
              >
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </NavLink>
              <button
                type="button"
                onClick={() => setLogoutOpen(true)}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-rose-400 transition hover:bg-rose-500/10"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>

      {/* Mobile Slide-Out Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="glass-card relative z-10 flex h-full w-72 flex-col justify-between overflow-y-auto p-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <img src={novaCrest} alt="NOVA" className="h-8 w-8" />
                  <div>
                    <p className="font-display text-sm font-bold text-white">NOVA • RAAJ</p>
                    <p className="text-[10px] text-zinc-400">SU College BCA</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-1">
                {sidebarLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileDrawerOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium ${
                          isActive
                            ? 'bg-purple-600/80 text-white'
                            : 'text-zinc-300 hover:bg-white/5'
                        }`
                      }
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
                {isStaff && (
                  <NavLink
                    to="/admin"
                    onClick={() => setMobileDrawerOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-sky-300 hover:bg-sky-500/10"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>Admin Dashboard</span>
                  </NavLink>
                )}
              </div>
            </div>

            <div className="border-t border-white/10 pt-3 space-y-1">
              <NavLink
                to="/settings"
                onClick={() => setMobileDrawerOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-zinc-300 hover:bg-white/5"
              >
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </NavLink>
              <button
                type="button"
                onClick={() => {
                  setMobileDrawerOpen(false);
                  setLogoutOpen(true);
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-rose-400 hover:bg-rose-500/10"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/10 bg-[#07070d]/95 backdrop-blur-xl lg:hidden"
      >
        <div className="grid grid-cols-5">
          {bottomNavLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/dashboard'}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium transition ${
                    isActive ? 'text-purple-400' : 'text-zinc-400 hover:text-zinc-200'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      <ConfirmDialog
        open={logoutOpen}
        title="Sign out of RAAJ / NOVA?"
        description="You will be returned to the login screen. Any local demo changes remain saved in this browser."
        confirmLabel="Logout"
        danger
        onConfirm={handleConfirmLogout}
        onCancel={() => setLogoutOpen(false)}
      />
    </div>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bell,
  BookOpen,
  CalendarCheck,
  Download,
  Eye,
  FileText,
  FolderKanban,
  Megaphone,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import suCampus from '@/assets/su-campus.svg';
import { PdfPreviewModal } from '@/components/PdfPreviewModal';
import { useAuth } from '@/context/AuthContext';
import { usePortal } from '@/context/PortalContext';
import { downloadStudyMaterial } from '@/services/fileService';
import { StudyMaterial } from '@/types';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { notices, materials, attendance, incrementDownload, notifications } = usePortal();
  const [previewMaterial, setPreviewMaterial] = useState<StudyMaterial | null>(null);

  const approvedMaterials = materials.filter((m) => m.approved);
  const yearAttendance = attendance.filter((a) => a.academicYear === (user?.academicYear ?? '2nd Year'));
  const totalAttended = yearAttendance.reduce((acc, s) => acc + s.attended, 0);
  const totalClasses = yearAttendance.reduce((acc, s) => acc + s.total, 0);
  const overallAttendance = totalClasses > 0 ? Math.round((totalAttended / totalClasses) * 100) : user?.attendanceRate ?? 88;
  const unreadNotifs = notifications.filter((n) => !n.read).length;

  const recentNotes = approvedMaterials
    .filter((m) => m.materialType !== 'syllabus')
    .slice(0, 4);

  const handleDownload = (mat: StudyMaterial) => {
    downloadStudyMaterial(mat);
    incrementDownload(mat.id);
  };

  const quickButtons = [
    { label: 'Syllabus', to: '/academics/syllabus', icon: BookOpen, color: 'from-purple-500/25 to-indigo-500/15 text-purple-300 border-purple-500/30' },
    { label: 'Attendance', to: '/academics/attendance', icon: CalendarCheck, color: 'from-sky-500/25 to-blue-500/15 text-sky-300 border-sky-500/30' },
    { label: 'Study Notes', to: '/academics/notes', icon: FileText, color: 'from-violet-500/25 to-purple-500/15 text-violet-300 border-violet-500/30' },
    { label: 'Portfolio', to: '/community/portfolio', icon: FolderKanban, color: 'from-emerald-500/20 to-teal-500/10 text-emerald-300 border-emerald-500/30' },
  ];

  const yearRouteMap = {
    '1st Year': '/academics/1st-year',
    '2nd Year': '/academics/2nd-year',
    '3rd Year': '/academics/3rd-year',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Hero Banner */}
      <section className="glass-card neon-border-purple relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-purple-200">
              <Sparkles className="h-3.5 w-3.5" />
              <span>NOVA • RAAJ PORTAL • {user?.academicYear}</span>
            </div>

            <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-sky-400">SU COLLEGE</span>
            </h1>
            <p className="text-sm font-medium tracking-wide text-zinc-300">
              BCA STUDENT PORTAL — Hello, <span className="text-white font-semibold">{user?.fullName}</span>! Your academic updates, notes, and community tools in one place.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={yearRouteMap[user?.academicYear ?? '2nd Year']}
                className="neon-btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white"
              >
                <span>Open {user?.academicYear} Hub</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/community/sharing"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-white/10"
              >
                <UploadCloud className="h-3.5 w-3.5 text-sky-400" />
                <span>Share Study Material</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10 shadow-neon-purple">
              <img
                src={suCampus}
                alt="SU College Campus Illustration"
                className="h-44 w-full object-cover sm:h-48"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="glass-card-hover rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">Study Materials</span>
            <FileText className="h-4 w-4 text-purple-400" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-white">{approvedMaterials.length}</p>
          <p className="mt-0.5 text-[11px] text-zinc-400">Approved PDFs, DOCs & PPTs</p>
        </div>

        <div className="glass-card-hover rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">Latest Notices</span>
            <Megaphone className="h-4 w-4 text-sky-400" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-white">{notices.length}</p>
          <p className="mt-0.5 text-[11px] text-zinc-400">{unreadNotifs} unread alerts</p>
        </div>

        <div className="glass-card-hover rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">Attendance</span>
            <CalendarCheck className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-white">{overallAttendance}%</p>
          <p className="mt-0.5 text-[11px] text-zinc-400">{user?.academicYear} average</p>
        </div>

        <div className="glass-card-hover rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">Enrollment ID</span>
            <Bell className="h-4 w-4 text-violet-400" />
          </div>
          <p className="mt-2 truncate font-display text-sm font-bold text-white sm:text-base">
            {user?.enrollmentNo}
          </p>
          <p className="mt-1 text-[11px] text-purple-300">{user?.semester}</p>
        </div>
      </section>

      {/* Latest Notices & Quick Access */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Latest Notices */}
        <section className="glass-card rounded-2xl p-5 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="font-display text-base font-semibold text-white">Latest Notices</h2>
            <Link
              to="/community/notices"
              className="inline-flex items-center gap-1 text-xs font-medium text-purple-300 hover:text-purple-200"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {notices.slice(0, 3).map((notice) => (
              <Link
                key={notice.id}
                to="/community/notices"
                className="flex items-start justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3.5 transition hover:border-purple-500/35 hover:bg-white/[0.05]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-purple-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-purple-300">
                      {notice.category}
                    </span>
                    <span className="text-[11px] text-zinc-400">{notice.targetYear}</span>
                  </div>
                  <p className="mt-1.5 truncate text-sm font-medium text-white">{notice.title}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">{notice.createdAt}</p>
                </div>
                {notice.isNew && (
                  <span className="shrink-0 rounded-md bg-purple-600 px-2 py-0.5 text-[10px] font-bold text-white">
                    New
                  </span>
                )}
              </Link>
            ))}
          </div>
        </section>

        {/* Quick Access */}
        <section className="glass-card rounded-2xl p-5 lg:col-span-5 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-base font-semibold text-white border-b border-white/10 pb-3">
              Quick Access
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {quickButtons.map((btn) => {
                const Icon = btn.icon;
                return (
                  <Link
                    key={btn.to}
                    to={btn.to}
                    className={`flex flex-col items-center justify-center gap-2 rounded-2xl border bg-gradient-to-br p-4 text-center transition hover:scale-[1.02] ${btn.color}`}
                  >
                    <Icon className="h-6 w-6" />
                    <span className="text-xs font-semibold text-white">{btn.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-white">Academic Profile Summary</p>
              <p className="text-[11px] text-zinc-400">
                {user?.notesSharedCount ?? 0} notes shared • {user?.projectsCount ?? 0} projects
              </p>
            </div>
            <Link
              to="/profile"
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/10"
            >
              Edit Profile
            </Link>
          </div>
        </section>
      </div>

      {/* Recent Study Notes */}
      <section className="glass-card rounded-2xl p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <h2 className="font-display text-base font-semibold text-white">Recent Study Notes</h2>
            <p className="text-xs text-zinc-400">Sample academic notes ready to preview & download</p>
          </div>
          <Link
            to="/academics/notes"
            className="inline-flex items-center gap-1 text-xs font-medium text-sky-300 hover:text-sky-200"
          >
            <span>Download Center</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {recentNotes.map((mat) => (
            <div
              key={mat.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-purple-500/35"
            >
              <div className="min-w-0">
                <span className="inline-block rounded bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-sky-300">
                  {mat.academicYear} • {mat.fileType}
                </span>
                <p className="mt-1 truncate text-sm font-medium text-white">{mat.title}</p>
                <p className="text-[11px] text-zinc-400">
                  {mat.subject} • {mat.fileSizeLabel}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPreviewMaterial(mat)}
                  className="rounded-lg border border-white/10 bg-white/5 p-2 text-zinc-300 hover:bg-white/10 hover:text-white"
                  aria-label={`Preview ${mat.title}`}
                >
                  <Eye className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload(mat)}
                  className="rounded-lg border border-purple-500/30 bg-purple-500/15 p-2 text-purple-300 hover:bg-purple-500/25"
                  aria-label={`Download ${mat.title}`}
                >
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PdfPreviewModal
        material={previewMaterial}
        onClose={() => setPreviewMaterial(null)}
        onDownload={handleDownload}
      />
    </motion.div>
  );
};

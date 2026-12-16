import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, CalendarCheck, Download, Eye, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PdfPreviewModal } from '@/components/PdfPreviewModal';
import { EmptyState } from '@/components/StatusViews';
import { usePortal } from '@/context/PortalContext';
import { useSmartBack } from '@/hooks/useSmartBack';
import { downloadStudyMaterial } from '@/services/fileService';
import { AcademicYear, StudyMaterial } from '@/types';

const YEAR_META: Record<
  AcademicYear,
  { subtitle: string; focus: string; semesters: string }
> = {
  '1st Year': {
    subtitle: 'Foundations of Computing, C Programming & Mathematics (Sample Data)',
    focus: 'Core logic building, structured C programming, digital systems & web basics.',
    semesters: 'Semester I & II',
  },
  '2nd Year': {
    subtitle: 'Data Structures, DBMS, Operating Systems & OOP (Sample Data)',
    focus: 'Database architecture, OS internals, C++ object-oriented design & modern web.',
    semesters: 'Semester III & IV',
  },
  '3rd Year': {
    subtitle: 'Networks, Software Engineering, Cloud & Capstone Project (Sample Data)',
    focus: 'Enterprise software engineering, networking protocols, Python & final project.',
    semesters: 'Semester V & VI',
  },
};

export const AcademicYearPage: React.FC<{ year: AcademicYear }> = ({ year }) => {
  const { materials, attendance, incrementDownload } = usePortal();
  const goBack = useSmartBack('/academics');
  const [previewMaterial, setPreviewMaterial] = useState<StudyMaterial | null>(null);

  const yearMaterials = materials.filter((m) => m.academicYear === year && m.approved);
  const yearAttendance = attendance.filter((a) => a.academicYear === year);
  const meta = YEAR_META[year];

  const handleDownload = (mat: StudyMaterial) => {
    downloadStudyMaterial(mat);
    incrementDownload(mat.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div className="glass-card neon-border-purple rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={goBack}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>

          <div className="flex gap-2">
            {(['1st Year', '2nd Year', '3rd Year'] as AcademicYear[]).map((yr) => {
              const path =
                yr === '1st Year'
                  ? '/academics/1st-year'
                  : yr === '2nd Year'
                    ? '/academics/2nd-year'
                    : '/academics/3rd-year';
              return (
                <Link
                  key={yr}
                  to={path}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    yr === year
                      ? 'bg-purple-600 text-white shadow-neon-purple'
                      : 'border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10'
                  }`}
                >
                  {yr}
                </Link>
              );
            })}
          </div>
        </div>

        <h1 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
          BCA {year} — {meta.semesters}
        </h1>
        <p className="mt-1 text-sm text-purple-300">{meta.subtitle}</p>
        <p className="mt-2 text-xs text-zinc-400">{meta.focus}</p>
      </div>

      {/* Materials for this year */}
      <section className="glass-card rounded-2xl p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-purple-400" />
            <h2 className="font-display text-base font-semibold text-white">
              {year} Syllabus & Study Notes (Sample)
            </h2>
          </div>
          <span className="text-xs text-zinc-400">{yearMaterials.length} items</span>
        </div>

        {yearMaterials.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title="No materials yet"
              description={`No approved materials found for BCA ${year}.`}
            />
          </div>
        ) : (
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {yearMaterials.map((mat) => (
              <div
                key={mat.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-purple-500/40"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-purple-500/20 px-1.5 py-0.5 text-[10px] font-bold uppercase text-purple-300">
                      {mat.materialType}
                    </span>
                    <span className="rounded bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-sky-300">
                      {mat.fileType}
                    </span>
                  </div>
                  <p className="mt-1.5 truncate text-sm font-semibold text-white">{mat.title}</p>
                  <p className="text-xs text-zinc-400">
                    {mat.subject} • {mat.fileSizeLabel} • {mat.downloads} downloads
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
                    className="rounded-lg border border-purple-500/30 bg-purple-500/20 p-2 text-purple-200 hover:bg-purple-500/30"
                    aria-label={`Download ${mat.title}`}
                  >
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Subject-wise Attendance Snapshot */}
      <section className="glass-card rounded-2xl p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <CalendarCheck className="h-4 w-4 text-sky-400" />
            <h2 className="font-display text-base font-semibold text-white">
              {year} Subject Attendance (Sample)
            </h2>
          </div>
          <Link to="/academics/attendance" className="text-xs text-sky-300 hover:underline">
            Full Attendance View
          </Link>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {yearAttendance.map((item) => {
            const pct = Math.round((item.attended / item.total) * 100);
            return (
              <div
                key={item.id}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-zinc-400">{item.subjectCode}</span>
                  <span className="text-sm font-bold text-white">{pct}%</span>
                </div>
                <p className="mt-1 font-medium text-sm text-white">{item.subjectName}</p>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-purple-500 to-sky-400"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="mt-2 text-[11px] text-zinc-400">
                  {item.attended} / {item.total} classes • {item.faculty}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="flex justify-end">
        <Link
          to="/academics/notes"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/10"
        >
          <FileText className="h-4 w-4 text-purple-400" />
          Browse All Subjects in Download Center
        </Link>
      </div>

      <PdfPreviewModal
        material={previewMaterial}
        onClose={() => setPreviewMaterial(null)}
        onDownload={handleDownload}
      />
    </motion.div>
  );
};

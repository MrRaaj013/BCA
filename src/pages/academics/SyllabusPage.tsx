import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Download, Eye } from 'lucide-react';
import { PdfPreviewModal } from '@/components/PdfPreviewModal';
import { EmptyState } from '@/components/StatusViews';
import { usePortal } from '@/context/PortalContext';
import { useSmartBack } from '@/hooks/useSmartBack';
import { downloadStudyMaterial } from '@/services/fileService';
import { AcademicYear, StudyMaterial } from '@/types';

const YEARS: AcademicYear[] = ['1st Year', '2nd Year', '3rd Year'];

export const SyllabusPage: React.FC = () => {
  const { materials, incrementDownload } = usePortal();
  const goBack = useSmartBack('/academics');
  const [selectedYear, setSelectedYear] = useState<AcademicYear>('1st Year');
  const [previewMaterial, setPreviewMaterial] = useState<StudyMaterial | null>(null);

  const syllabusList = materials.filter(
    (m) => m.materialType === 'syllabus' && m.academicYear === selectedYear && m.approved
  );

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
        <button
          type="button"
          onClick={goBack}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </button>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">BCA Syllabus</h1>
            <p className="mt-1 text-sm text-zinc-400">
              Choose your academic year to preview and download sample syllabus documents.
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/15 text-purple-300">
            <BookOpen className="h-6 w-6" />
          </div>
        </div>

        {/* Year Tabs */}
        <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 sm:max-w-md">
          {YEARS.map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setSelectedYear(yr)}
              className={`rounded-xl py-2 text-xs font-semibold transition ${
                selectedYear === yr
                  ? 'bg-purple-600 text-white shadow-neon-purple'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {yr}
            </button>
          ))}
        </div>
      </div>

      <section className="glass-card rounded-2xl p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h2 className="font-display text-base font-semibold text-white">
            BCA {selectedYear} – Sample Syllabus
          </h2>
          <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-sky-300">
            Demo Data
          </span>
        </div>

        {syllabusList.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title="No syllabus uploaded"
              description={`No sample syllabus files found for ${selectedYear}.`}
            />
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {syllabusList.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-purple-500/40"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold text-rose-300">
                      {item.fileType}
                    </span>
                    <span className="text-xs text-zinc-400">{item.semester}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {item.fileName} • {item.fileSizeLabel} • {item.downloads} downloads
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewMaterial(item)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-white/10"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload(item)}
                    className="neon-btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <PdfPreviewModal
        material={previewMaterial}
        onClose={() => setPreviewMaterial(null)}
        onDownload={handleDownload}
      />
    </motion.div>
  );
};

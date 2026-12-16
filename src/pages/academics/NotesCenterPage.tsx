import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Download, Eye, FileText, Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { PdfPreviewModal } from '@/components/PdfPreviewModal';
import { EmptyState } from '@/components/StatusViews';
import { usePortal } from '@/context/PortalContext';
import { useSmartBack } from '@/hooks/useSmartBack';
import { downloadStudyMaterial } from '@/services/fileService';
import { AcademicYear, StudyMaterial } from '@/types';

export const NotesCenterPage: React.FC = () => {
  const { materials, incrementDownload } = usePortal();
  const goBack = useSmartBack('/academics');
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [yearFilter, setYearFilter] = useState<AcademicYear | 'All'>('All');
  const [typeFilter, setTypeFilter] = useState<'All' | 'notes' | 'syllabus' | 'community'>('All');
  const [previewMaterial, setPreviewMaterial] = useState<StudyMaterial | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return materials.filter((m) => {
      if (!m.approved) return false;
      if (yearFilter !== 'All' && m.academicYear !== yearFilter) return false;
      if (typeFilter !== 'All' && m.materialType !== typeFilter) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.fileName.toLowerCase().includes(q)
      );
    });
  }, [materials, query, yearFilter, typeFilter]);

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
      <div className="glass-card neon-border-blue rounded-3xl p-6">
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
            <h1 className="font-display text-2xl font-bold text-white">
              Subject-wise Notes & Download Center
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Search, preview, and download approved study materials across all BCA years.
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-500/30 bg-sky-500/15 text-sky-300">
            <FileText className="h-6 w-6" />
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mt-5 grid gap-3 sm:grid-cols-12">
          <div className="relative sm:col-span-6">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by subject, title, or filename..."
              className="input-glass pl-10"
            />
          </div>

          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value as AcademicYear | 'All')}
            aria-label="Filter by academic year"
            className="input-glass bg-[#0d0d17] sm:col-span-3"
          >
            <option value="All">All Years</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
            aria-label="Filter by material category"
            className="input-glass bg-[#0d0d17] sm:col-span-3"
          >
            <option value="All">All Categories</option>
            <option value="notes">Subject Notes</option>
            <option value="syllabus">Syllabus</option>
            <option value="community">Community Shared</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching study materials"
          description="Try clearing your search query or switching the academic year filter."
          action={
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setYearFilter('All');
                setTypeFilter('All');
              }}
              className="neon-btn-primary rounded-xl px-4 py-2 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((mat) => (
            <div
              key={mat.id}
              className="glass-card-hover flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-purple-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-purple-300">
                    {mat.academicYear} • {mat.semester}
                  </span>
                  <span className="rounded-lg border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-bold text-sky-300">
                    {mat.fileType} • {mat.fileSizeLabel}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-base font-semibold text-white">
                  {mat.title}
                </h2>
                <p className="mt-1 text-xs text-zinc-400">
                  {mat.subject} • Uploaded by {mat.uploadedBy}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="text-xs text-zinc-400">{mat.downloads} downloads</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewMaterial(mat)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/10"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload(mat)}
                    className="neon-btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <PdfPreviewModal
        material={previewMaterial}
        onClose={() => setPreviewMaterial(null)}
        onDownload={handleDownload}
      />
    </motion.div>
  );
};

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Eye,
  FileUp,
  UploadCloud,
  XCircle,
} from 'lucide-react';
import { PdfPreviewModal } from '@/components/PdfPreviewModal';
import { useAuth } from '@/context/AuthContext';
import { usePortal } from '@/context/PortalContext';
import { useSmartBack } from '@/hooks/useSmartBack';
import {
  downloadStudyMaterial,
  formatFileSize,
  validateUploadFile,
} from '@/services/fileService';
import { AcademicYear, AllowedFileType, StudyMaterial } from '@/types';

export const ShareNotesPage: React.FC = () => {
  const { user } = useAuth();
  const { materials, addMaterial, incrementDownload } = usePortal();
  const goBack = useSmartBack('/community');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [detectedType, setDetectedType] = useState<AllowedFileType>('PDF');
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [academicYear, setAcademicYear] = useState<AcademicYear>(user?.academicYear ?? '2nd Year');
  const [semester, setSemester] = useState('Sem III');
  const [summary, setSummary] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [previewMaterial, setPreviewMaterial] = useState<StudyMaterial | null>(null);

  const handleFileChange = (file: File | null) => {
    setError(null);
    setSuccessMsg(null);
    if (!file) return;

    const validation = validateUploadFile(file);
    if (!validation.valid || !validation.detectedType) {
      setSelectedFile(null);
      setError(validation.error ?? 'Invalid file.');
      return;
    }

    setSelectedFile(file);
    setDetectedType(validation.detectedType);
    if (!title) {
      setTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' '));
    }
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!selectedFile) {
      setError('Please select a PDF, DOC, DOCX, PPT, or PPTX file first.');
      return;
    }
    if (title.trim().length < 3) {
      setError('Please provide a clear title (at least 3 characters).');
      return;
    }
    if (subject.trim().length < 2) {
      setError('Please enter the subject name.');
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    const isStaff = user?.role === 'admin' || user?.role === 'teacher';

    addMaterial({
      title: title.trim(),
      subject: subject.trim(),
      materialType: 'community',
      academicYear,
      semester,
      fileName: selectedFile.name,
      fileType: detectedType,
      fileSizeLabel: formatFileSize(selectedFile.size),
      fileSizeBytes: selectedFile.size,
      uploadedBy: user?.fullName ?? 'Student',
      uploadedByRole: user?.role ?? 'student',
      approved: isStaff, // Student uploads require admin/teacher approval
      isSampleDemo: false,
      previewSummary:
        summary.trim() || `Shared study material for ${subject.trim()} (${academicYear}).`,
      sampleTopics: [
        `Subject: ${subject.trim()}`,
        `Format: ${detectedType} (${formatFileSize(selectedFile.size)})`,
      ],
      objectUrl,
    });

    setSuccessMsg(
      isStaff
        ? 'File uploaded and published immediately.'
        : 'File uploaded successfully! It is now queued for Teacher/Admin approval in the Admin Dashboard.'
    );
    setSelectedFile(null);
    setTitle('');
    setSubject('');
    setSummary('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDownload = (mat: StudyMaterial) => {
    downloadStudyMaterial(mat);
    incrementDownload(mat.id);
  };

  const sharedList = materials.filter(
    (m) => m.approved || m.uploadedBy === user?.fullName
  );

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
            <h1 className="font-display text-2xl font-bold text-white">
              Share Notes & Study Materials
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Upload PDF, DOC, DOCX, PPT, or PPTX files (Max 20 MB). Student uploads require approval.
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/15 text-purple-300">
            <UploadCloud className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Upload Form */}
      <form onSubmit={handleUploadSubmit} className="glass-card rounded-2xl p-6 space-y-4">
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const file = e.dataTransfer.files?.[0] ?? null;
            handleFileChange(file);
          }}
          onClick={() => fileInputRef.current?.click()}
          className="cursor-pointer rounded-2xl border-2 border-dashed border-purple-500/35 bg-purple-500/[0.04] p-8 text-center transition hover:border-purple-400/70 hover:bg-purple-500/[0.08]"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,.ppt,.pptx"
            className="hidden"
            onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
          />
          <FileUp className="mx-auto h-10 w-10 text-purple-400" />
          <p className="mt-3 text-sm font-semibold text-white">
            {selectedFile
              ? `Selected: ${selectedFile.name} (${formatFileSize(selectedFile.size)})`
              : 'Click to upload or drag & drop'}
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            Allowed: PDF, DOC, DOCX, PPT, PPTX • Maximum size: 20 MB
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300">
            <XCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-300">Material Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. DBMS Normalization Unit 3"
              className="input-glass"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-300">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. DBMS"
              className="input-glass"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-300">Academic Year</label>
            <select
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value as AcademicYear)}
              className="input-glass bg-[#0d0d17]"
            >
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-300">Semester</label>
            <input
              type="text"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              placeholder="e.g. Sem III"
              className="input-glass"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-300">
            Short Description (Optional)
          </label>
          <textarea
            rows={2}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Brief overview of topics covered..."
            className="input-glass"
          />
        </div>

        <button
          type="submit"
          className="neon-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white"
        >
          <UploadCloud className="h-4 w-4" />
          Upload Study Material
        </button>
      </form>

      {/* Shared Files List */}
      <section className="glass-card rounded-2xl p-5">
        <h2 className="font-display text-base font-semibold text-white border-b border-white/10 pb-3">
          Community Shared Files ({sharedList.length})
        </h2>
        <div className="mt-4 space-y-3">
          {sharedList.map((mat) => (
            <div
              key={mat.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-bold text-sky-300">
                    {mat.fileType}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {mat.academicYear} • {mat.fileSizeLabel}
                  </span>
                  {!mat.approved && (
                    <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                      Pending Approval
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-semibold text-white">{mat.title}</p>
                <p className="text-xs text-zinc-400">
                  {mat.subject} • By {mat.uploadedBy}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewMaterial(mat)}
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-zinc-300 hover:bg-white/10 hover:text-white"
                  aria-label={`Preview ${mat.title}`}
                >
                  <Eye className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload(mat)}
                  className="rounded-xl border border-purple-500/30 bg-purple-500/20 p-2 text-purple-200 hover:bg-purple-500/30"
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

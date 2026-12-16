import React from 'react';
import { Download, FileText, Sparkles, X } from 'lucide-react';
import { StudyMaterial } from '@/types';

interface PdfPreviewModalProps {
  material: StudyMaterial | null;
  onClose: () => void;
  onDownload: (material: StudyMaterial) => void;
}

export const PdfPreviewModal: React.FC<PdfPreviewModalProps> = ({
  material,
  onClose,
  onDownload,
}) => {
  if (!material) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-preview-title"
    >
      <div className="glass-card neon-border-blue flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/30">
              <FileText className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h3 id="pdf-preview-title" className="truncate text-base font-semibold text-white">
                {material.title}
              </h3>
              <p className="truncate text-xs text-zinc-400">
                {material.fileName} • {material.fileType} • {material.fileSizeLabel}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onDownload(material)}
              className="neon-btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              Download
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 bg-white/5 p-2 text-zinc-400 hover:bg-white/10 hover:text-white"
              aria-label="Close preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 space-y-5">
          {material.objectUrl && material.fileType === 'PDF' ? (
            <div className="overflow-hidden rounded-xl border border-white/10 bg-black/40">
              <iframe
                src={material.objectUrl}
                title={material.title}
                className="h-[58vh] w-full"
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#0b0b14] p-6 shadow-inner">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/15 px-3 py-1 text-xs font-medium text-purple-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {material.isSampleDemo ? 'Sample Document Preview' : 'Uploaded Document Preview'}
                </span>
                <span className="text-xs text-zinc-400">
                  {material.academicYear} • {material.semester}
                </span>
              </div>

              <h4 className="text-lg font-semibold text-white">{material.subject}</h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {material.previewSummary}
              </p>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Key Topics & Sections
                </p>
                <ul className="mt-2.5 space-y-2">
                  {material.sampleTopics.map((topic, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.03] px-3.5 py-2.5 text-sm text-zinc-200"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-[11px] font-bold text-blue-300">
                        {index + 1}
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-xs text-zinc-400">
                <span>Uploaded by: {material.uploadedBy}</span>
                <span>Downloads: {material.downloads}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

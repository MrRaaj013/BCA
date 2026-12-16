import { AllowedFileType, StudyMaterial } from '@/types';

export const MAX_UPLOAD_SIZE_BYTES = 20 * 1024 * 1024; // 20 MB

const EXTENSION_TO_TYPE: Record<string, AllowedFileType> = {
  pdf: 'PDF',
  doc: 'DOC',
  docx: 'DOCX',
  ppt: 'PPT',
  pptx: 'PPTX',
};

export interface FileValidationResult {
  valid: boolean;
  error?: string;
  detectedType?: AllowedFileType;
}

export function validateUploadFile(file: File): FileValidationResult {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  const detectedType = EXTENSION_TO_TYPE[ext];

  if (!detectedType) {
    return {
      valid: false,
      error: 'Unsupported file format. Only PDF, DOC, DOCX, PPT, and PPTX files are allowed.',
    };
  }

  if (file.size <= 0) {
    return {
      valid: false,
      error: 'Selected file is empty (0 bytes). Please choose a valid document.',
    };
  }

  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return {
      valid: false,
      error: `File exceeds the 20 MB limit (${formatFileSize(file.size)}). Please upload a smaller file.`,
    };
  }

  return { valid: true, detectedType };
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Triggers a real browser download for either a user-uploaded file (objectUrl)
 * or a generated sample summary document for demo materials.
 */
export function downloadStudyMaterial(material: StudyMaterial): void {
  const link = document.createElement('a');

  if (material.objectUrl) {
    link.href = material.objectUrl;
    link.download = material.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  const content = [
    '============================================================',
    'RAAJ | NOVA – SU COLLEGE BCA STUDENT PORTAL (DEMO MATERIAL)',
    '============================================================',
    `Title:         ${material.title}`,
    `Subject:       ${material.subject}`,
    `Academic Year: ${material.academicYear} (${material.semester})`,
    `File Type:     ${material.fileType}`,
    `Uploaded By:   ${material.uploadedBy}`,
    `Date:          ${material.uploadedAt}`,
    '',
    'SUMMARY:',
    material.previewSummary,
    '',
    'SAMPLE TOPICS COVERED:',
    ...material.sampleTopics.map((topic, idx) => `  ${idx + 1}. ${topic}`),
    '',
    'NOTE: This is a demonstration sample file generated locally by',
    'the RAAJ / NOVA BCA Student Portal in Demo Mode.',
    '============================================================',
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = material.fileName.replace(/\.(pdf|docx?|pptx?)$/i, '_sample.txt');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

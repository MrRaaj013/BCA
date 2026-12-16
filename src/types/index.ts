export type UserRole = 'student' | 'teacher' | 'admin';

export type AcademicYear = '1st Year' | '2nd Year' | '3rd Year';

export interface UserProfile {
  id: string;
  enrollmentNo: string;
  fullName: string;
  email: string;
  role: UserRole;
  academicYear: AcademicYear;
  semester: string;
  avatarUrl?: string;
  bio: string;
  skills: string[];
  githubUrl?: string;
  linkedinUrl?: string;
  status: 'active' | 'suspended';
  attendanceRate: number;
  notesSharedCount: number;
  projectsCount: number;
}

export interface NoticeItem {
  id: string;
  title: string;
  content: string;
  category: 'Exam' | 'Academic' | 'Event' | 'General';
  targetYear: AcademicYear | 'All Years';
  dateLabel: string;
  createdAt: string;
  isNew?: boolean;
  isPinned?: boolean;
  authorName: string;
}

export type AllowedFileType = 'PDF' | 'DOC' | 'DOCX' | 'PPT' | 'PPTX';

export interface StudyMaterial {
  id: string;
  title: string;
  subject: string;
  materialType: 'syllabus' | 'notes' | 'community';
  academicYear: AcademicYear;
  semester: string;
  fileName: string;
  fileType: AllowedFileType;
  fileSizeLabel: string;
  fileSizeBytes: number;
  uploadedBy: string;
  uploadedByRole: UserRole;
  uploadedAt: string;
  downloads: number;
  approved: boolean;
  isSampleDemo: boolean;
  previewSummary: string;
  sampleTopics: string[];
  objectUrl?: string;
}

export interface SubjectAttendance {
  id: string;
  subjectCode: string;
  subjectName: string;
  academicYear: AcademicYear;
  attended: number;
  total: number;
  faculty: string;
}

export interface TimetableSlot {
  id: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat';
  time: string;
  subject: string;
  room: string;
  faculty: string;
  academicYear: AcademicYear;
}

export interface StudentProject {
  id: string;
  studentId: string;
  studentName: string;
  enrollmentNo: string;
  academicYear: AcademicYear;
  title: string;
  description: string;
  techStack: string[];
  repoUrl?: string;
  demoUrl?: string;
  featured: boolean;
  likes: number;
  createdAt: string;
}

export interface PortalNotification {
  id: string;
  title: string;
  message: string;
  timeAgo: string;
  read: boolean;
  linkTo: string;
  type: 'notice' | 'material' | 'system';
}

export type TeamMemberKey = 'principal' | 'teacher' | 'developer';

export interface TeamProfileConfig {
  key: TeamMemberKey;
  route: string;
  name: string;
  designation: string;
  department: string;
  institution: string;
  shortSubtitle: string;
  description: string;
  highlights: string[];
  email: string;
  officeHours: string;
  portraitUrl: string;
  accentColor: 'purple' | 'blue' | 'violet';
  isDemoData: boolean;
}

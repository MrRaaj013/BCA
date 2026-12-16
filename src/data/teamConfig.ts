import principalPortrait from '@/assets/team-principal.svg';
import teacherPortrait from '@/assets/team-teacher.svg';
import developerPortrait from '@/assets/team-developer.svg';
import { TeamMemberKey, TeamProfileConfig } from '@/types';

/**
 * SINGLE CONFIGURATION FILE FOR COLLEGE TEAM PROFILES
 * Edit any field below to update the Principal, Class Teacher, or Developer profiles
 * across the entire portal.
 *
 * NOTE: All names, designations, and details below are fictional demo data.
 */
export const TEAM_PROFILES_CONFIG: Record<TeamMemberKey, TeamProfileConfig> = {
  principal: {
    key: 'principal',
    route: '/college/principal',
    name: 'Dr. S. R. Verma',
    designation: 'Principal (Demo Profile)',
    department: 'Administration & Academic Leadership',
    institution: 'SU College, Hilsa (Demo Institution)',
    shortSubtitle: 'SU College, Hilsa',
    description:
      'Leading academic excellence, digital campus transformation, and student-first innovation across undergraduate programs. This is fictional demonstration data for the NOVA / RAAJ BCA Student Portal.',
    highlights: [
      '20+ years in higher education leadership (Demo)',
      'Champion of modern Computer Applications curriculum',
      'Mentor for student research & tech initiatives',
    ],
    email: 'principal.demo@sucollege-bca.edu',
    officeHours: 'Mon – Fri, 10:30 AM – 01:30 PM',
    portraitUrl: principalPortrait,
    accentColor: 'purple',
    isDemoData: true,
  },
  teacher: {
    key: 'teacher',
    route: '/college/teacher',
    name: 'Dr. Amit Kumar',
    designation: 'Class Teacher & Faculty Coordinator (Demo Profile)',
    department: 'BCA Department',
    institution: 'SU College, Hilsa (Demo Institution)',
    shortSubtitle: 'BCA Department',
    description:
      'Dedicated to mentoring BCA students in Core Programming, Database Management Systems, and Software Engineering. Oversees attendance tracking, academic guidance, and project reviews. (Fictional demo data)',
    highlights: [
      'Faculty Coordinator – BCA 1st, 2nd & 3rd Year (Demo)',
      'Specialization in DBMS, OS & Distributed Systems',
      'Project & Internship Mentor for Final Year Cohorts',
    ],
    email: 'amit.kumar.demo@sucollege-bca.edu',
    officeHours: 'Mon – Sat, 11:00 AM – 03:00 PM',
    portraitUrl: teacherPortrait,
    accentColor: 'blue',
    isDemoData: true,
  },
  developer: {
    key: 'developer',
    route: '/college/developer',
    name: 'Rahul Kumar',
    designation: 'Lead Student Developer (Demo Profile)',
    department: 'BCA 2nd Year',
    institution: 'SU College, Hilsa (Demo Institution)',
    shortSubtitle: 'BCA 2nd Year',
    description:
      'Full-stack student developer and UI/UX architect behind the RAAJ / NOVA SU College BCA Student Portal. Focused on building fast, accessible, SaaS-grade academic tools for fellow students. (Fictional demo data)',
    highlights: [
      'Built RAAJ / NOVA BCA Portal with React, TypeScript & Supabase',
      'Full-Stack Web & Cloud Architecture Enthusiast',
      'Open-source contributor & peer study group lead',
    ],
    email: 'rahul.dev.demo@sucollege-bca.edu',
    officeHours: 'Student Innovation Lab • 02:00 PM – 04:30 PM',
    portraitUrl: developerPortrait,
    accentColor: 'violet',
    isDemoData: true,
  },
};

export const COLLEGE_INFO_CONFIG = {
  portalName: 'NOVA',
  editionName: 'RAAJ',
  collegeName: 'SU College, Hilsa',
  departmentName: 'Department of Computer Applications (BCA)',
  tagline: 'Learn. Code. Create. Succeed.',
  establishedDemo: 'Demo Academic Portal • 2026 Edition',
  aboutText:
    'RAAJ (powered by the NOVA interface) is a futuristic, SaaS-grade student portal designed for the BCA Department of SU College. It unifies syllabus access, subject-wise notes, attendance analytics, peer file sharing, student portfolios, and administrative workflows in one responsive platform.',
  contactEmail: 'bca.portal.demo@sucollege.edu',
  contactPhone: '+91 90000 00000 (Demo)',
  address: 'SU College Campus, Hilsa, Nalanda (Demo Address)',
};

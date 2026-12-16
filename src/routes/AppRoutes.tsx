import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PortalLayout } from '@/layouts/PortalLayout';
import { AcademicCenterPage } from '@/pages/academics/AcademicCenterPage';
import { AcademicYearPage } from '@/pages/academics/AcademicYearPage';
import { AttendancePage } from '@/pages/academics/AttendancePage';
import { AttendanceRegisterPage } from '@/pages/academics/AttendanceRegisterPage';
import { NotesCenterPage } from '@/pages/academics/NotesCenterPage';
import { SyllabusPage } from '@/pages/academics/SyllabusPage';
import { AdminPage } from '@/pages/AdminPage';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { CollegeInfoPage } from '@/pages/college/CollegeInfoPage';
import { TeamProfilePage } from '@/pages/college/TeamProfilePage';
import { CommunityHubPage } from '@/pages/community/CommunityHubPage';
import { DirectoryPage } from '@/pages/community/DirectoryPage';
import { NoticesPage } from '@/pages/community/NoticesPage';
import { PortfolioPage } from '@/pages/community/PortfolioPage';
import { ShareNotesPage } from '@/pages/community/ShareNotesPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { SettingsPage } from '@/pages/SettingsPage';
import { ProtectedRoute, PublicOnlyRoute } from '@/routes/ProtectedRoute';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route element={<PublicOnlyRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Route>

      {/* Protected Portal Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<PortalLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />

          {/* Academic Center */}
          <Route path="/academics" element={<AcademicCenterPage />} />
          <Route path="/academics/1st-year" element={<AcademicYearPage year="1st Year" />} />
          <Route path="/academics/2nd-year" element={<AcademicYearPage year="2nd Year" />} />
          <Route path="/academics/3rd-year" element={<AcademicYearPage year="3rd Year" />} />
          <Route path="/academics/syllabus" element={<SyllabusPage />} />
          <Route path="/academics/attendance" element={<AttendancePage />} />
          <Route path="/academics/register" element={<AttendanceRegisterPage />} />
          <Route path="/academics/notes" element={<NotesCenterPage />} />

          {/* Student Community */}
          <Route path="/community" element={<CommunityHubPage />} />
          <Route path="/community/notices" element={<NoticesPage />} />
          <Route path="/community/sharing" element={<ShareNotesPage />} />
          <Route path="/community/directory" element={<DirectoryPage />} />
          <Route path="/community/portfolio" element={<PortfolioPage />} />

          {/* College Info & Team Profiles */}
          <Route path="/college" element={<CollegeInfoPage />} />
          <Route path="/college/principal" element={<TeamProfilePage memberKey="principal" />} />
          <Route path="/college/teacher" element={<TeamProfilePage memberKey="teacher" />} />
          <Route path="/college/developer" element={<TeamProfilePage memberKey="developer" />} />

          {/* User & Admin */}
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Route>
      </Route>

      {/* Default & Fallback */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

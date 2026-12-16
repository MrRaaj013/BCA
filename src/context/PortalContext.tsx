import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_ATTENDANCE,
  INITIAL_MATERIALS,
  INITIAL_NOTICES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROJECTS,
  INITIAL_STUDENT_DIRECTORY,
  INITIAL_TIMETABLE,
} from '@/data/demoData';
import {
  AttendanceMark,
  formatDateKey,
  generateInitialMonthAttendance,
  INITIAL_REGISTER_STUDENTS,
  RegisterStudent,
} from '@/data/registerData';
import { TEAM_PROFILES_CONFIG } from '@/data/teamConfig';
import {
  AcademicYear,
  NoticeItem,
  PortalNotification,
  StudentProject,
  StudyMaterial,
  SubjectAttendance,
  TeamMemberKey,
  TeamProfileConfig,
  TimetableSlot,
  UserProfile,
} from '@/types';

interface PortalContextValue {
  notices: NoticeItem[];
  materials: StudyMaterial[];
  attendance: SubjectAttendance[];
  timetable: TimetableSlot[];
  projects: StudentProject[];
  directoryUsers: UserProfile[];
  notifications: PortalNotification[];
  teamProfiles: Record<TeamMemberKey, TeamProfileConfig>;
  registerStudents: RegisterStudent[];
  dailyAttendance: Record<string, Record<string, AttendanceMark>>;
  addNotice: (notice: Omit<NoticeItem, 'id' | 'createdAt' | 'dateLabel'>) => void;
  updateNotice: (id: string, patch: Partial<NoticeItem>) => void;
  deleteNotice: (id: string) => void;
  addMaterial: (material: Omit<StudyMaterial, 'id' | 'downloads' | 'uploadedAt'>) => void;
  approveMaterial: (id: string) => void;
  deleteMaterial: (id: string) => void;
  incrementDownload: (id: string) => void;
  updateAttendance: (id: string, attended: number, total: number) => void;
  markDailyAttendance: (
    dateKey: string,
    studentId: string,
    mark: AttendanceMark | null,
    isAdminOverride?: boolean
  ) => boolean;
  markAllTodayPresent: (dateKey: string, studentIds: string[], isAdminOverride?: boolean) => boolean;
  addRegisterStudent: (name: string, academicYear: AcademicYear) => void;
  updateRegisterStudent: (id: string, patch: Partial<RegisterStudent>) => void;
  deleteRegisterStudent: (id: string) => void;
  addProject: (project: Omit<StudentProject, 'id' | 'likes' | 'createdAt'>) => void;
  toggleProjectLike: (id: string) => void;
  deleteProject: (id: string) => void;
  toggleUserStatus: (id: string) => void;
  updateUserRole: (id: string, role: UserProfile['role']) => void;
  updateTeamProfile: (key: TeamMemberKey, patch: Partial<TeamProfileConfig>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  resetDemoData: () => void;
}

const PortalContext = createContext<PortalContextValue | undefined>(undefined);

const STORAGE_KEY = 'raaj_nova_portal_state_v1';

interface PersistedState {
  notices: NoticeItem[];
  materials: StudyMaterial[];
  attendance: SubjectAttendance[];
  timetable: TimetableSlot[];
  projects: StudentProject[];
  directoryUsers: UserProfile[];
  notifications: PortalNotification[];
  teamProfiles: Record<TeamMemberKey, TeamProfileConfig>;
  registerStudents: RegisterStudent[];
  dailyAttendance: Record<string, Record<string, AttendanceMark>>;
}

function getDefaultState(): PersistedState {
  return {
    notices: INITIAL_NOTICES,
    materials: INITIAL_MATERIALS,
    attendance: INITIAL_ATTENDANCE,
    timetable: INITIAL_TIMETABLE,
    projects: INITIAL_PROJECTS,
    directoryUsers: INITIAL_STUDENT_DIRECTORY,
    notifications: INITIAL_NOTIFICATIONS,
    teamProfiles: TEAM_PROFILES_CONFIG,
    registerStudents: INITIAL_REGISTER_STUDENTS,
    dailyAttendance: generateInitialMonthAttendance(INITIAL_REGISTER_STUDENTS),
  };
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const defaults = getDefaultState();
    return {
      notices: parsed.notices ?? defaults.notices,
      materials: parsed.materials ?? defaults.materials,
      attendance: parsed.attendance ?? defaults.attendance,
      timetable: parsed.timetable ?? defaults.timetable,
      projects: parsed.projects ?? defaults.projects,
      directoryUsers: parsed.directoryUsers ?? defaults.directoryUsers,
      notifications: parsed.notifications ?? defaults.notifications,
      teamProfiles: parsed.teamProfiles ?? defaults.teamProfiles,
      registerStudents: parsed.registerStudents ?? defaults.registerStudents,
      dailyAttendance: parsed.dailyAttendance ?? defaults.dailyAttendance,
    };
  } catch {
    return getDefaultState();
  }
}

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    try {
      // Omit ephemeral blob objectUrls when serializing to localStorage
      const serializable: PersistedState = {
        ...state,
        materials: state.materials.map(({ objectUrl: _omit, ...rest }) => rest),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // Ignore quota errors in restricted environments
    }
  }, [state]);

  const addNotice = (notice: Omit<NoticeItem, 'id' | 'createdAt' | 'dateLabel'>) => {
    const now = new Date();
    const dateLabel = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
    const newNotice: NoticeItem = {
      ...notice,
      id: `not-${Date.now()}`,
      createdAt: 'Just now',
      dateLabel,
      isNew: true,
    };
    const newNotif: PortalNotification = {
      id: `notif-${Date.now()}`,
      title: `New Notice: ${notice.title}`,
      message: notice.content.slice(0, 90) + (notice.content.length > 90 ? '…' : ''),
      timeAgo: 'Just now',
      read: false,
      linkTo: '/community/notices',
      type: 'notice',
    };
    setState((prev) => ({
      ...prev,
      notices: [newNotice, ...prev.notices],
      notifications: [newNotif, ...prev.notifications],
    }));
  };

  const updateNotice = (id: string, patch: Partial<NoticeItem>) => {
    setState((prev) => ({
      ...prev,
      notices: prev.notices.map((n) => (n.id === id ? { ...n, ...patch } : n)),
    }));
  };

  const deleteNotice = (id: string) => {
    setState((prev) => ({
      ...prev,
      notices: prev.notices.filter((n) => n.id !== id),
    }));
  };

  const addMaterial = (material: Omit<StudyMaterial, 'id' | 'downloads' | 'uploadedAt'>) => {
    const now = new Date();
    const uploadedAt = now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const newMaterial: StudyMaterial = {
      ...material,
      id: `mat-${Date.now()}`,
      downloads: 0,
      uploadedAt,
    };
    setState((prev) => ({
      ...prev,
      materials: [newMaterial, ...prev.materials],
    }));
  };

  const approveMaterial = (id: string) => {
    setState((prev) => ({
      ...prev,
      materials: prev.materials.map((m) => (m.id === id ? { ...m, approved: true } : m)),
    }));
  };

  const deleteMaterial = (id: string) => {
    setState((prev) => ({
      ...prev,
      materials: prev.materials.filter((m) => m.id !== id),
    }));
  };

  const incrementDownload = (id: string) => {
    setState((prev) => ({
      ...prev,
      materials: prev.materials.map((m) =>
        m.id === id ? { ...m, downloads: m.downloads + 1 } : m
      ),
    }));
  };

  const updateAttendance = (id: string, attended: number, total: number) => {
    const safeTotal = Math.max(1, total);
    const safeAttended = Math.max(0, Math.min(attended, safeTotal));
    setState((prev) => ({
      ...prev,
      attendance: prev.attendance.map((a) =>
        a.id === id ? { ...a, attended: safeAttended, total: safeTotal } : a
      ),
    }));
  };

  const markDailyAttendance = (
    dateKey: string,
    studentId: string,
    mark: AttendanceMark | null,
    isAdminOverride = false
  ): boolean => {
    const todayKey = formatDateKey(new Date());
    if (!isAdminOverride && dateKey !== todayKey) {
      return false; // Locked after 12:00 AM midnight for non-admin users
    }
    setState((prev) => {
      const prevDay = { ...(prev.dailyAttendance[dateKey] ?? {}) };
      if (mark === null) {
        delete prevDay[studentId];
      } else {
        prevDay[studentId] = mark;
      }
      return {
        ...prev,
        dailyAttendance: {
          ...prev.dailyAttendance,
          [dateKey]: prevDay,
        },
      };
    });
    return true;
  };

  const markAllTodayPresent = (
    dateKey: string,
    studentIds: string[],
    isAdminOverride = false
  ): boolean => {
    const todayKey = formatDateKey(new Date());
    if (!isAdminOverride && dateKey !== todayKey) {
      return false;
    }
    setState((prev) => {
      const prevDay = { ...(prev.dailyAttendance[dateKey] ?? {}) };
      studentIds.forEach((id) => {
        prevDay[id] = 'P';
      });
      return {
        ...prev,
        dailyAttendance: {
          ...prev.dailyAttendance,
          [dateKey]: prevDay,
        },
      };
    });
    return true;
  };

  const addRegisterStudent = (name: string, academicYear: AcademicYear) => {
    setState((prev) => {
      const maxRoll = prev.registerStudents.reduce((m, s) => Math.max(m, s.rollNo), 0);
      const nextRoll = maxRoll + 1;
      const padded = String(nextRoll).padStart(3, '0');
      const newStudent: RegisterStudent = {
        id: `reg-stu-${Date.now()}`,
        rollNo: nextRoll,
        name: name.trim(),
        enrollmentNo: `SUC-BCA-2026-${padded}`,
        academicYear,
      };
      return {
        ...prev,
        registerStudents: [...prev.registerStudents, newStudent],
      };
    });
  };

  const updateRegisterStudent = (id: string, patch: Partial<RegisterStudent>) => {
    setState((prev) => ({
      ...prev,
      registerStudents: prev.registerStudents.map((s) =>
        s.id === id ? { ...s, ...patch } : s
      ),
    }));
  };

  const deleteRegisterStudent = (id: string) => {
    setState((prev) => ({
      ...prev,
      registerStudents: prev.registerStudents.filter((s) => s.id !== id),
    }));
  };

  const addProject = (project: Omit<StudentProject, 'id' | 'likes' | 'createdAt'>) => {
    const newProj: StudentProject = {
      ...project,
      id: `proj-${Date.now()}`,
      likes: 1,
      createdAt: 'Just now',
    };
    setState((prev) => ({
      ...prev,
      projects: [newProj, ...prev.projects],
    }));
  };

  const toggleProjectLike = (id: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p)),
    }));
  };

  const deleteProject = (id: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const toggleUserStatus = (id: string) => {
    setState((prev) => ({
      ...prev,
      directoryUsers: prev.directoryUsers.map((u) =>
        u.id === id ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u
      ),
    }));
  };

  const updateUserRole = (id: string, role: UserProfile['role']) => {
    setState((prev) => ({
      ...prev,
      directoryUsers: prev.directoryUsers.map((u) => (u.id === id ? { ...u, role } : u)),
    }));
  };

  const updateTeamProfile = (key: TeamMemberKey, patch: Partial<TeamProfileConfig>) => {
    setState((prev) => ({
      ...prev,
      teamProfiles: {
        ...prev.teamProfiles,
        [key]: { ...prev.teamProfiles[key], ...patch },
      },
    }));
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(getDefaultState());
  };

  return (
    <PortalContext.Provider
      value={{
        ...state,
        addNotice,
        updateNotice,
        deleteNotice,
        addMaterial,
        approveMaterial,
        deleteMaterial,
        incrementDownload,
        updateAttendance,
        markDailyAttendance,
        markAllTodayPresent,
        addRegisterStudent,
        updateRegisterStudent,
        deleteRegisterStudent,
        addProject,
        toggleProjectLike,
        deleteProject,
        toggleUserStatus,
        updateUserRole,
        updateTeamProfile,
        markNotificationRead,
        markAllNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
};

export function usePortal(): PortalContextValue {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used within PortalProvider');
  return ctx;
}

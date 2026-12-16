import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEMO_ACCOUNTS } from '@/data/demoData';
import { isSupabaseConfigured, supabase } from '@/services/supabaseClient';
import { AcademicYear, UserProfile } from '@/types';

interface RegisteredRecord {
  password: string;
  user: UserProfile;
}

interface AuthContextValue {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isDemoMode: boolean;
  isLoading: boolean;
  login: (identifier: string, password: string, rememberMe: boolean) => Promise<{ ok: boolean; error?: string }>;
  register: (payload: {
    fullName: string;
    email: string;
    enrollmentNo: string;
    academicYear: AcademicYear;
    password: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateCurrentUser: (patch: Partial<UserProfile>) => void;
  requestPasswordReset: (identifier: string) => Promise<{ ok: boolean; message: string }>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const SESSION_KEY = 'raaj_nova_active_user';
const REGISTERED_USERS_KEY = 'raaj_nova_registered_users';

function loadStoredUsers(): RegisteredRecord[] {
  try {
    const raw = localStorage.getItem(REGISTERED_USERS_KEY);
    if (!raw) return [...DEMO_ACCOUNTS];
    const parsed = JSON.parse(raw) as RegisteredRecord[];
    return parsed.length > 0 ? parsed : [...DEMO_ACCOUNTS];
  } catch {
    return [...DEMO_ACCOUNTS];
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const isDemoMode = !isSupabaseConfigured();

  useEffect(() => {
    try {
      const remembered = localStorage.getItem(SESSION_KEY) ?? sessionStorage.getItem(SESSION_KEY);
      if (remembered) {
        setUser(JSON.parse(remembered) as UserProfile);
      }
    } catch {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const persistUser = (profile: UserProfile | null, rememberMe = true) => {
    setUser(profile);
    if (!profile) {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
      return;
    }
    const serialized = JSON.stringify(profile);
    if (rememberMe) {
      localStorage.setItem(SESSION_KEY, serialized);
      sessionStorage.removeItem(SESSION_KEY);
    } else {
      sessionStorage.setItem(SESSION_KEY, serialized);
      localStorage.removeItem(SESSION_KEY);
    }
  };

  const login = async (
    identifier: string,
    password: string,
    rememberMe: boolean
  ): Promise<{ ok: boolean; error?: string }> => {
    const cleanId = identifier.trim().toLowerCase();
    if (!cleanId || !password) {
      return { ok: false, error: 'Please enter your Email / Enrollment ID and password.' };
    }

    if (!isDemoMode && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanId,
        password,
      });
      if (error || !data.user) {
        return { ok: false, error: error?.message ?? 'Invalid credentials.' };
      }
      const { data: profileRow } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .single();

      const profile: UserProfile = {
        id: data.user.id,
        enrollmentNo: profileRow?.enrollment_no ?? 'SUC-BCA-NEW',
        fullName: profileRow?.full_name ?? data.user.email ?? 'Student',
        email: data.user.email ?? cleanId,
        role: profileRow?.role ?? 'student',
        academicYear: profileRow?.academic_year ?? '1st Year',
        semester: 'Active Semester',
        bio: profileRow?.bio ?? '',
        skills: profileRow?.skills ?? [],
        status: profileRow?.status ?? 'active',
        attendanceRate: 85,
        notesSharedCount: 0,
        projectsCount: 0,
      };
      persistUser(profile, rememberMe);
      return { ok: true };
    }

    // Demo Mode authentication
    await new Promise((r) => setTimeout(r, 320));
    const records = loadStoredUsers();
    const matched = records.find(
      (rec) =>
        rec.user.email.toLowerCase() === cleanId ||
        rec.user.enrollmentNo.toLowerCase() === cleanId
    );

    if (!matched || matched.password !== password) {
      return {
        ok: false,
        error: 'Invalid Email / Enrollment ID or password. Try the demo credentials shown below.',
      };
    }

    if (matched.user.status === 'suspended') {
      return {
        ok: false,
        error: 'This account has been suspended by an administrator.',
      };
    }

    persistUser(matched.user, rememberMe);
    return { ok: true };
  };

  const register = async (payload: {
    fullName: string;
    email: string;
    enrollmentNo: string;
    academicYear: AcademicYear;
    password: string;
  }): Promise<{ ok: boolean; error?: string }> => {
    const email = payload.email.trim().toLowerCase();
    const enrollmentNo = payload.enrollmentNo.trim().toUpperCase();

    if (!isDemoMode && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password: payload.password,
        options: {
          data: {
            full_name: payload.fullName.trim(),
            enrollment_no: enrollmentNo,
            academic_year: payload.academicYear,
          },
        },
      });
      if (error || !data.user) {
        return { ok: false, error: error?.message ?? 'Registration failed.' };
      }
      return { ok: true };
    }

    await new Promise((r) => setTimeout(r, 350));
    const records = loadStoredUsers();
    const exists = records.some(
      (r) =>
        r.user.email.toLowerCase() === email ||
        r.user.enrollmentNo.toUpperCase() === enrollmentNo
    );
    if (exists) {
      return {
        ok: false,
        error: 'An account with this Email or Enrollment Number already exists.',
      };
    }

    const semesterMap: Record<AcademicYear, string> = {
      '1st Year': 'Semester I',
      '2nd Year': 'Semester III',
      '3rd Year': 'Semester V',
    };

    const newUser: UserProfile = {
      id: `stu-${Date.now()}`,
      enrollmentNo,
      fullName: payload.fullName.trim(),
      email,
      role: 'student',
      academicYear: payload.academicYear,
      semester: semesterMap[payload.academicYear],
      bio: `BCA ${payload.academicYear} student at SU College.`,
      skills: ['C', 'HTML/CSS'],
      status: 'active',
      attendanceRate: 85,
      notesSharedCount: 0,
      projectsCount: 0,
    };

    const updated = [...records, { password: payload.password, user: newUser }];
    localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(updated));
    persistUser(newUser, true);
    return { ok: true };
  };

  const logout = async () => {
    if (!isDemoMode && supabase) {
      await supabase.auth.signOut();
    }
    persistUser(null);
  };

  const updateCurrentUser = (patch: Partial<UserProfile>) => {
    if (!user) return;
    const updatedUser = { ...user, ...patch };
    const useLocal = Boolean(localStorage.getItem(SESSION_KEY));
    persistUser(updatedUser, useLocal);

    // Also sync in demo user list
    const records = loadStoredUsers();
    const nextRecords = records.map((rec) =>
      rec.user.id === updatedUser.id ? { ...rec, user: updatedUser } : rec
    );
    localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(nextRecords));
  };

  const requestPasswordReset = async (
    identifier: string
  ): Promise<{ ok: boolean; message: string }> => {
    const clean = identifier.trim().toLowerCase();
    if (!clean) {
      return { ok: false, message: 'Enter your registered email or enrollment ID.' };
    }
    if (!isDemoMode && supabase) {
      const { error } = await supabase.auth.resetPasswordForEmail(clean);
      if (error) return { ok: false, message: error.message };
      return { ok: true, message: 'Password reset link sent to your email.' };
    }
    await new Promise((r) => setTimeout(r, 300));
    return {
      ok: true,
      message:
        'Demo Mode: Password reset simulation completed. No real email was sent; use the demo credentials to sign in.',
    };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isDemoMode,
        isLoading,
        login,
        register,
        logout,
        updateCurrentUser,
        requestPasswordReset,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

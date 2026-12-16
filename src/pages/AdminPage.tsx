import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Megaphone,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { usePortal } from '@/context/PortalContext';
import { useSmartBack } from '@/hooks/useSmartBack';
import { AcademicYear, NoticeItem, TeamMemberKey, UserRole } from '@/types';

type AdminTab = 'approvals' | 'notices' | 'accounts' | 'register' | 'attendance' | 'portfolios' | 'team';

export const AdminPage: React.FC = () => {
  const { user } = useAuth();
  const {
    notices,
    materials,
    attendance,
    projects,
    directoryUsers,
    registerStudents,
    teamProfiles,
    addNotice,
    deleteNotice,
    approveMaterial,
    deleteMaterial,
    updateAttendance,
    addRegisterStudent,
    updateRegisterStudent,
    deleteRegisterStudent,
    deleteProject,
    toggleUserStatus,
    updateUserRole,
    updateTeamProfile,
  } = usePortal();
  const goBack = useSmartBack('/dashboard');

  const [tab, setTab] = useState<AdminTab>('approvals');

  // Notice form state
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeContent, setNoticeContent] = useState('');
  const [noticeCategory, setNoticeCategory] = useState<NoticeItem['category']>('Academic');
  const [noticeYear, setNoticeYear] = useState<AcademicYear | 'All Years'>('All Years');
  const [noticeStatus, setNoticeStatus] = useState<string | null>(null);

  // Register student form state
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentYear, setNewStudentYear] = useState<AcademicYear>('1st Year');

  // Team editor state
  const [selectedTeamKey, setSelectedTeamKey] = useState<TeamMemberKey>('principal');
  const currentTeam = teamProfiles[selectedTeamKey];
  const [teamName, setTeamName] = useState(currentTeam.name);
  const [teamDesignation, setTeamDesignation] = useState(currentTeam.designation);
  const [teamDept, setTeamDept] = useState(currentTeam.department);
  const [teamDesc, setTeamDesc] = useState(currentTeam.description);
  const [teamSaved, setTeamSaved] = useState(false);

  const isAuthorized = user?.role === 'admin' || user?.role === 'teacher';

  if (!isAuthorized) {
    return (
      <div className="glass-card border-rose-500/40 rounded-3xl p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-400">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-bold text-white">Access Restricted</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Student accounts cannot access administrative actions. Please sign in as a Teacher or Admin
          to manage notices, approvals, attendance, and accounts.
        </p>
        <Link
          to="/dashboard"
          className="neon-btn-primary mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white"
        >
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const pendingMaterials = materials.filter((m) => !m.approved);

  const handlePublishNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (noticeTitle.trim().length < 4 || noticeContent.trim().length < 8) {
      setNoticeStatus('Please enter a valid notice title and content.');
      return;
    }
    addNotice({
      title: noticeTitle.trim(),
      content: noticeContent.trim(),
      category: noticeCategory,
      targetYear: noticeYear,
      authorName: user?.fullName ?? 'Admin',
      isPinned: true,
    });
    setNoticeTitle('');
    setNoticeContent('');
    setNoticeStatus('Notice published to the Notice Board.');
  };

  const handleSelectTeamKey = (key: TeamMemberKey) => {
    setSelectedTeamKey(key);
    const t = teamProfiles[key];
    setTeamName(t.name);
    setTeamDesignation(t.designation);
    setTeamDept(t.department);
    setTeamDesc(t.description);
    setTeamSaved(false);
  };

  const handleSaveTeamProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateTeamProfile(selectedTeamKey, {
      name: teamName.trim(),
      designation: teamDesignation.trim(),
      department: teamDept.trim(),
      description: teamDesc.trim(),
    });
    setTeamSaved(true);
  };

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'approvals', label: `Files & Approvals (${pendingMaterials.length})` },
    { id: 'notices', label: 'Notices' },
    { id: 'accounts', label: 'Accounts' },
    { id: 'register', label: `1–60 Register (${registerStudents.length})` },
    { id: 'attendance', label: 'Attendance' },
    { id: 'portfolios', label: 'Portfolios' },
    { id: 'team', label: 'Team Profiles' },
  ];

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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-0.5 text-[11px] font-semibold text-sky-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{user?.role?.toUpperCase()} CONSOLE</span>
            </span>
            <h1 className="mt-2 font-display text-2xl font-bold text-white">
              Admin & Faculty Control Center
            </h1>
            <p className="text-xs text-zinc-400">
              Manage student accounts, notices, shared files, attendance, portfolios, and team profiles.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                tab === t.id
                  ? 'bg-purple-600 text-white shadow-neon-purple'
                  : 'border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: FILE APPROVALS & MATERIALS */}
      {tab === 'approvals' && (
        <section className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-base font-semibold text-white">
            Approve Shared Study Files ({pendingMaterials.length} pending)
          </h2>
          {materials.map((mat) => (
            <div
              key={mat.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                      mat.approved
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {mat.approved ? 'Approved' : 'Pending Approval'}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {mat.academicYear} • {mat.fileType}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-white">{mat.title}</p>
                <p className="text-xs text-zinc-400">Uploaded by {mat.uploadedBy}</p>
              </div>
              <div className="flex items-center gap-2">
                {!mat.approved && (
                  <button
                    type="button"
                    onClick={() => approveMaterial(mat.id)}
                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Approve
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => deleteMaterial(mat.id)}
                  className="inline-flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* TAB 2: NOTICES */}
      {tab === 'notices' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handlePublishNotice}
            className="glass-card rounded-2xl p-6 space-y-4 lg:col-span-5"
          >
            <div className="flex items-center gap-2">
              <Megaphone className="h-4 w-4 text-purple-400" />
              <h2 className="font-display text-base font-semibold text-white">Publish Notice</h2>
            </div>
            {noticeStatus && (
              <p className="rounded-xl border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-xs text-sky-300">
                {noticeStatus}
              </p>
            )}
            <input
              type="text"
              value={noticeTitle}
              onChange={(e) => setNoticeTitle(e.target.value)}
              placeholder="Notice title"
              className="input-glass"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={noticeCategory}
                onChange={(e) => setNoticeCategory(e.target.value as NoticeItem['category'])}
                className="input-glass bg-[#0d0d17]"
              >
                <option value="Academic">Academic</option>
                <option value="Exam">Exam</option>
                <option value="Event">Event</option>
                <option value="General">General</option>
              </select>
              <select
                value={noticeYear}
                onChange={(e) => setNoticeYear(e.target.value as AcademicYear | 'All Years')}
                className="input-glass bg-[#0d0d17]"
              >
                <option value="All Years">All Years</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
              </select>
            </div>
            <textarea
              rows={3}
              value={noticeContent}
              onChange={(e) => setNoticeContent(e.target.value)}
              placeholder="Write notice details..."
              className="input-glass"
            />
            <button
              type="submit"
              className="neon-btn-primary w-full rounded-xl py-2.5 text-xs font-semibold text-white"
            >
              Publish Notice
            </button>
          </form>

          <section className="glass-card rounded-2xl p-6 space-y-3 lg:col-span-7">
            <h2 className="font-display text-base font-semibold text-white">
              Active Notices ({notices.length})
            </h2>
            {notices.map((n) => (
              <div
                key={n.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">{n.title}</p>
                  <p className="text-xs text-zinc-400">
                    {n.category} • {n.targetYear}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteNotice(n.id)}
                  className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20"
                  aria-label="Delete notice"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* TAB 3: ACCOUNTS */}
      {tab === 'accounts' && (
        <section className="glass-card rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-sky-400" />
            <h2 className="font-display text-base font-semibold text-white">
              Manage Student & Faculty Accounts ({directoryUsers.length})
            </h2>
          </div>
          {directoryUsers.map((acc) => (
            <div
              key={acc.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <div>
                <p className="text-sm font-semibold text-white">{acc.fullName}</p>
                <p className="text-xs text-zinc-400">
                  {acc.enrollmentNo} • {acc.email}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={acc.role}
                  onChange={(e) => updateUserRole(acc.id, e.target.value as UserRole)}
                  className="rounded-lg border border-white/10 bg-[#0d0d17] px-2.5 py-1.5 text-xs text-zinc-200"
                >
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                  <option value="admin">Admin</option>
                </select>
                <button
                  type="button"
                  onClick={() => toggleUserStatus(acc.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    acc.status === 'active'
                      ? 'border border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                      : 'border border-rose-500/30 bg-rose-500/15 text-rose-300'
                  }`}
                >
                  {acc.status === 'active' ? 'Active' : 'Suspended'}
                </button>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* TAB 4: 1–60 REGISTER MANAGEMENT */}
      {tab === 'register' && (
        <section className="card-25d rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-semibold text-white">
                Manage 1–60 Student Register
              </h2>
              <p className="text-xs text-zinc-400">
                Add, rename, or remove students in the monthly attendance register.
              </p>
            </div>
            <Link
              to="/academics/register"
              className="cell-25d neon-btn-primary rounded-xl px-4 py-2 text-xs font-semibold text-white"
            >
              Open 1–60 Tap Register
            </Link>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (newStudentName.trim().length < 2) return;
              addRegisterStudent(newStudentName, newStudentYear);
              setNewStudentName('');
            }}
            className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:grid-cols-12"
          >
            <input
              type="text"
              value={newStudentName}
              onChange={(e) => setNewStudentName(e.target.value)}
              placeholder="New student full name..."
              className="input-glass sm:col-span-6"
            />
            <select
              value={newStudentYear}
              onChange={(e) => setNewStudentYear(e.target.value as AcademicYear)}
              className="input-glass bg-[#0d0d17] sm:col-span-3"
            >
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
            </select>
            <button
              type="submit"
              className="cell-25d neon-btn-primary rounded-xl py-2 text-xs font-semibold text-white sm:col-span-3"
            >
              + Add Student
            </button>
          </form>

          <div className="max-h-96 space-y-2 overflow-y-auto pr-1">
            {registerStudents.map((stu) => (
              <div
                key={stu.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <span className="w-8 font-mono text-xs font-bold text-purple-300">
                    #{stu.rollNo}
                  </span>
                  <input
                    type="text"
                    value={stu.name}
                    onChange={(e) => updateRegisterStudent(stu.id, { name: e.target.value })}
                    aria-label={`Edit name for Roll ${stu.rollNo}`}
                    className="input-glass max-w-xs py-1.5 text-xs"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={stu.academicYear}
                    onChange={(e) =>
                      updateRegisterStudent(stu.id, {
                        academicYear: e.target.value as AcademicYear,
                      })
                    }
                    className="rounded-lg border border-white/10 bg-[#0d0d17] px-2.5 py-1.5 text-xs text-zinc-200"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => deleteRegisterStudent(stu.id)}
                    className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-300 hover:bg-rose-500/20"
                    aria-label={`Remove ${stu.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 5: ATTENDANCE */}
      {tab === 'attendance' && (
        <section className="glass-card rounded-2xl p-6 space-y-3">
          <h2 className="font-display text-base font-semibold text-white">
            Manage Attendance Records
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {attendance.map((rec) => (
              <div
                key={rec.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div>
                  <p className="text-sm font-semibold text-white">{rec.subjectName}</p>
                  <p className="text-xs text-zinc-400">
                    {rec.academicYear} • {Math.round((rec.attended / rec.total) * 100)}%
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateAttendance(rec.id, rec.attended + 1, rec.total + 1)}
                    className="rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25"
                  >
                    + Present
                  </button>
                  <button
                    type="button"
                    onClick={() => updateAttendance(rec.id, rec.attended, rec.total + 1)}
                    className="rounded-lg border border-amber-500/30 bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-300 hover:bg-amber-500/25"
                  >
                    + Class
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 5: PORTFOLIOS */}
      {tab === 'portfolios' && (
        <section className="glass-card rounded-2xl p-6 space-y-3">
          <h2 className="font-display text-base font-semibold text-white">
            Manage Student Portfolios ({projects.length})
          </h2>
          {projects.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <div>
                <p className="text-sm font-semibold text-white">{p.title}</p>
                <p className="text-xs text-zinc-400">
                  By {p.studentName} ({p.academicYear})
                </p>
              </div>
              <button
                type="button"
                onClick={() => deleteProject(p.id)}
                className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20"
                aria-label="Delete project"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </section>
      )}

      {/* TAB 6: TEAM PROFILES */}
      {tab === 'team' && (
        <form onSubmit={handleSaveTeamProfile} className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-base font-semibold text-white">
              Manage Principal, Class Teacher & Developer Profiles
            </h2>
            <div className="flex gap-2">
              {(['principal', 'teacher', 'developer'] as TeamMemberKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSelectTeamKey(key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                    selectedTeamKey === key
                      ? 'bg-purple-600 text-white'
                      : 'border border-white/10 bg-white/5 text-zinc-300'
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          {teamSaved && (
            <p className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-300">
              Team profile updated! Visit the College Team page to view changes.
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">Name</label>
              <input
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="input-glass"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">Designation</label>
              <input
                type="text"
                value={teamDesignation}
                onChange={(e) => setTeamDesignation(e.target.value)}
                className="input-glass"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-300">Department</label>
            <input
              type="text"
              value={teamDept}
              onChange={(e) => setTeamDept(e.target.value)}
              className="input-glass"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-300">Description</label>
            <textarea
              rows={3}
              value={teamDesc}
              onChange={(e) => setTeamDesc(e.target.value)}
              className="input-glass"
            />
          </div>

          <button
            type="submit"
            className="neon-btn-primary rounded-xl px-5 py-2 text-xs font-semibold text-white"
          >
            Update Profile
          </button>
        </form>
      )}
    </motion.div>
  );
};

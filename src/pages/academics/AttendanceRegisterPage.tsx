import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CalendarDays,
  CheckCheck,
  Clock,
  Download,
  Lock,
  Search,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { usePortal } from '@/context/PortalContext';
import { AttendanceMark, formatDateKey } from '@/data/registerData';
import { useSmartBack } from '@/hooks/useSmartBack';
import { AcademicYear } from '@/types';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function getNextMark(current?: AttendanceMark): AttendanceMark | null {
  if (!current) return 'P';
  if (current === 'P') return 'A';
  if (current === 'A') return 'L';
  return null;
}

function getCountdownToMidnight(now: Date): string {
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diff = Math.max(0, Math.floor((midnight.getTime() - now.getTime()) / 1000));
  const h = String(Math.floor(diff / 3600)).padStart(2, '0');
  const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
  const s = String(diff % 60).padStart(2, '0');
  return `${h}h ${m}m ${s}s`;
}

export const AttendanceRegisterPage: React.FC = () => {
  const { user } = useAuth();
  const {
    registerStudents,
    dailyAttendance,
    markDailyAttendance,
    markAllTodayPresent,
  } = usePortal();
  const goBack = useSmartBack('/academics');

  const [now, setNow] = useState<Date>(() => new Date());
  const todayKey = formatDateKey(now);

  const [selectedMonth, setSelectedMonth] = useState<number>(() => new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState<number>(() => new Date().getFullYear());
  const [yearFilter, setYearFilter] = useState<AcademicYear | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileView, setMobileView] = useState<'today' | 'grid'>('today');
  const [adminUnlock, setAdminUnlock] = useState(false);
  const [lockNotice, setLockNotice] = useState<string | null>(null);

  const isTeacher = user?.role === 'teacher';
  const isAdmin = user?.role === 'admin';
  const canEditToday = isTeacher || isAdmin;
  const canOverridePast = isAdmin && adminUnlock;

  // Live clock that automatically rolls over at 12:00:00 AM
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const daysInMonth = useMemo(() => {
    const total = new Date(selectedYear, selectedMonth + 1, 0).getDate();
    return Array.from({ length: total }, (_, idx) => {
      const dayNum = idx + 1;
      const d = new Date(selectedYear, selectedMonth, dayNum);
      const dateKey = formatDateKey(d);
      const weekday = d.toLocaleDateString('en-US', { weekday: 'short' });
      return { dayNum, dateKey, weekday };
    });
  }, [selectedYear, selectedMonth]);

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return registerStudents.filter((stu) => {
      if (yearFilter !== 'All' && stu.academicYear !== yearFilter) return false;
      if (!q) return true;
      return (
        stu.name.toLowerCase().includes(q) ||
        String(stu.rollNo).includes(q) ||
        stu.enrollmentNo.toLowerCase().includes(q)
      );
    });
  }, [registerStudents, yearFilter, searchQuery]);

  // Compute today's summary
  const todayStats = useMemo(() => {
    const todayMap = dailyAttendance[todayKey] ?? {};
    let present = 0;
    let absent = 0;
    let leave = 0;
    filteredStudents.forEach((s) => {
      const m = todayMap[s.id];
      if (m === 'P') present++;
      else if (m === 'A') absent++;
      else if (m === 'L') leave++;
    });
    return { present, absent, leave, total: filteredStudents.length };
  }, [dailyAttendance, todayKey, filteredStudents]);

  const handleCellTap = (dateKey: string, studentId: string, current?: AttendanceMark) => {
    setLockNotice(null);
    if (!canEditToday) {
      setLockNotice('Only Teachers or Admins can mark attendance.');
      return;
    }
    const isToday = dateKey === todayKey;
    if (!isToday && !canOverridePast) {
      setLockNotice(
        dateKey < todayKey
          ? `Date ${dateKey} is locked after 12:00 AM. Only today's register (${todayKey}) is open for marking.`
          : `Future date ${dateKey} is not open yet.`
      );
      return;
    }
    const next = getNextMark(current);
    markDailyAttendance(dateKey, studentId, next, canOverridePast);
  };

  const handleSetMark = (studentId: string, mark: AttendanceMark) => {
    if (!canEditToday) return;
    markDailyAttendance(todayKey, studentId, mark, canOverridePast);
  };

  const handleExportCsv = () => {
    const headers = ['Roll No', 'Enrollment No', 'Student Name', 'Year', ...daysInMonth.map((d) => String(d.dayNum)), 'Total Present'];
    const rows = filteredStudents.map((stu) => {
      let presentCount = 0;
      const dayMarks = daysInMonth.map((d) => {
        const m = dailyAttendance[d.dateKey]?.[stu.id] ?? '-';
        if (m === 'P') presentCount++;
        return m;
      });
      return [stu.rollNo, stu.enrollmentNo, `"${stu.name}"`, stu.academicYear, ...dayMarks, presentCount].join(',');
    });
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BCA_Attendance_${MONTH_NAMES[selectedMonth]}_${selectedYear}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-5"
    >
      {/* 2.5D Header Card */}
      <section className="card-25d rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={goBack}
            className="cell-25d inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              <Clock className="h-3.5 w-3.5" />
              <span>Today Open: {todayKey} • Locks in {getCountdownToMidnight(now)}</span>
            </span>

            {isAdmin && (
              <button
                type="button"
                onClick={() => setAdminUnlock((v) => !v)}
                className={`cell-25d inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  adminUnlock
                    ? 'border-amber-400/50 bg-amber-500/20 text-amber-200'
                    : 'border-white/15 bg-white/5 text-zinc-300'
                }`}
              >
                {adminUnlock ? <Unlock className="h-3.5 w-3.5" /> : <ShieldCheck className="h-3.5 w-3.5" />}
                <span>{adminUnlock ? 'Admin Override: ON' : 'Admin Unlock Past Dates'}</span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
              1–60 Attendance Register
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">
              Tap today&apos;s box to mark <span className="text-emerald-300 font-semibold">P (Present)</span>,{' '}
              <span className="text-rose-300 font-semibold">A (Absent)</span>, or{' '}
              <span className="text-amber-300 font-semibold">L (Leave)</span>. Previous dates auto-lock at 12:00 AM.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {canEditToday && (
              <button
                type="button"
                onClick={() =>
                  markAllTodayPresent(
                    todayKey,
                    filteredStudents.map((s) => s.id),
                    canOverridePast
                  )
                }
                className="cell-25d neon-btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white"
              >
                <CheckCheck className="h-4 w-4" />
                Mark All Present Today
              </button>
            )}
            <button
              type="button"
              onClick={handleExportCsv}
              className="cell-25d inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/10"
            >
              <Download className="h-4 w-4 text-sky-400" />
              Export CSV
            </button>
          </div>
        </div>

        {/* 2.5D Summary Strip */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
            <p className="text-[11px] text-zinc-400">Total Students</p>
            <p className="mt-1 font-display text-xl font-bold text-white">{todayStats.total}</p>
          </div>
          <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-3">
            <p className="text-[11px] text-emerald-300">Present Today</p>
            <p className="mt-1 font-display text-xl font-bold text-emerald-200">{todayStats.present}</p>
          </div>
          <div className="rounded-2xl border border-rose-500/25 bg-rose-500/10 p-3">
            <p className="text-[11px] text-rose-300">Absent Today</p>
            <p className="mt-1 font-display text-xl font-bold text-rose-200">{todayStats.absent}</p>
          </div>
          <div className="rounded-2xl border border-amber-500/25 bg-amber-500/10 p-3">
            <p className="text-[11px] text-amber-300">Leave Today</p>
            <p className="mt-1 font-display text-xl font-bold text-amber-200">{todayStats.leave}</p>
          </div>
        </div>

        {/* Controls: Search, Year, Month */}
        <div className="mt-4 grid gap-3 sm:grid-cols-12">
          <div className="relative sm:col-span-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search roll no. or student name..."
              className="input-glass pl-10"
            />
          </div>

          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value as AcademicYear | 'All')}
            aria-label="Filter by academic year"
            className="input-glass bg-[#0d0d17] sm:col-span-3"
          >
            <option value="All">All 60 Students (1–60)</option>
            <option value="1st Year">1st Year (Roll 1–20)</option>
            <option value="2nd Year">2nd Year (Roll 21–40)</option>
            <option value="3rd Year">3rd Year (Roll 41–60)</option>
          </select>

          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(Number(e.target.value))}
            aria-label="Select month"
            className="input-glass bg-[#0d0d17] sm:col-span-3"
          >
            {MONTH_NAMES.map((m, idx) => (
              <option key={m} value={idx}>
                {m}
              </option>
            ))}
          </select>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            aria-label="Select calendar year"
            className="input-glass bg-[#0d0d17] sm:col-span-2"
          >
            {[2025, 2026, 2027].map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>
        </div>

        {lockNotice && (
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
            <Lock className="h-4 w-4 shrink-0" />
            <span>{lockNotice}</span>
          </div>
        )}
      </section>

      {/* Mobile View Switcher */}
      <div className="flex items-center justify-between gap-2 md:hidden">
        <div className="grid w-full grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1">
          <button
            type="button"
            onClick={() => setMobileView('today')}
            className={`rounded-xl py-2 text-xs font-semibold transition ${
              mobileView === 'today' ? 'bg-purple-600 text-white shadow-neon-purple' : 'text-zinc-400'
            }`}
          >
            Quick Tap Today ({todayKey})
          </button>
          <button
            type="button"
            onClick={() => setMobileView('grid')}
            className={`rounded-xl py-2 text-xs font-semibold transition ${
              mobileView === 'grid' ? 'bg-purple-600 text-white shadow-neon-purple' : 'text-zinc-400'
            }`}
          >
            Full Month Grid
          </button>
        </div>
      </div>

      {/* MOBILE QUICK-TAP TODAY CARDS */}
      <section className={`${mobileView === 'today' ? 'grid' : 'hidden'} gap-3 md:hidden`}>
        {filteredStudents.map((stu) => {
          const todayMark = dailyAttendance[todayKey]?.[stu.id];
          const monthPresent = daysInMonth.filter(
            (d) => dailyAttendance[d.dateKey]?.[stu.id] === 'P'
          ).length;

          return (
            <div key={stu.id} className="card-25d rounded-2xl p-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold text-purple-300">
                    Roll #{stu.rollNo} • {stu.academicYear}
                  </span>
                  <p className="text-sm font-semibold text-white">{stu.name}</p>
                </div>
                <span className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-xs font-semibold text-sky-300">
                  {monthPresent} days
                </span>
              </div>

              {canEditToday && (
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {(['P', 'A', 'L'] as AttendanceMark[]).map((mark) => {
                    const active = todayMark === mark;
                    const styles =
                      mark === 'P'
                        ? active
                          ? 'bg-emerald-600 text-white border-emerald-400'
                          : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                        : mark === 'A'
                          ? active
                            ? 'bg-rose-600 text-white border-rose-400'
                            : 'bg-rose-500/10 text-rose-300 border-rose-500/25'
                          : active
                            ? 'bg-amber-600 text-white border-amber-400'
                            : 'bg-amber-500/10 text-amber-300 border-amber-500/25';
                    return (
                      <button
                        key={mark}
                        type="button"
                        onClick={() => handleSetMark(stu.id, mark)}
                        className={`cell-25d rounded-xl border py-2 text-xs font-bold ${styles}`}
                      >
                        {mark === 'P' ? 'Present' : mark === 'A' ? 'Absent' : 'Leave'}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* DESKTOP & FULL MONTH 2.5D REGISTER MATRIX */}
      <section
        className={`card-25d overflow-hidden rounded-3xl ${
          mobileView === 'grid' ? 'block' : 'hidden md:block'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-purple-400" />
            <span className="font-display text-sm font-semibold text-white">
              {MONTH_NAMES[selectedMonth]} {selectedYear} — Roll No. 1 to 60
            </span>
          </div>
          <span className="text-xs text-zinc-400">
            Scroll horizontally for all {daysInMonth.length} days
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 bg-[#0b0b15]">
                <th className="sticky left-0 z-20 w-12 bg-[#0b0b15] px-3 py-3 font-semibold text-zinc-300 border-r border-white/10">
                  Roll
                </th>
                <th className="sticky left-12 z-20 min-w-[160px] bg-[#0b0b15] px-3 py-3 font-semibold text-zinc-200 border-r border-white/10">
                  Student Name
                </th>
                <th className="px-3 py-3 text-center font-semibold text-sky-300 border-r border-white/10 whitespace-nowrap">
                  Days Present
                </th>
                {daysInMonth.map((day) => {
                  const isToday = day.dateKey === todayKey;
                  const isLocked = !isToday && !canOverridePast;
                  return (
                    <th
                      key={day.dateKey}
                      className={`min-w-[44px] px-1.5 py-2.5 text-center border-r border-white/5 ${
                        isToday
                          ? 'bg-purple-600/25 text-white ring-1 ring-inset ring-purple-400/60'
                          : 'text-zinc-400'
                      }`}
                    >
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] uppercase">{day.weekday}</span>
                        <span className="text-xs font-bold">{day.dayNum}</span>
                        {isLocked ? (
                          <Lock className="mt-0.5 h-2.5 w-2.5 text-zinc-500" />
                        ) : (
                          <span className="mt-0.5 text-[9px] font-bold text-emerald-400">OPEN</span>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {filteredStudents.map((stu) => {
                const monthPresent = daysInMonth.filter(
                  (d) => dailyAttendance[d.dateKey]?.[stu.id] === 'P'
                ).length;
                const markedDays = daysInMonth.filter(
                  (d) => Boolean(dailyAttendance[d.dateKey]?.[stu.id])
                ).length;
                const pct = markedDays > 0 ? Math.round((monthPresent / markedDays) * 100) : 0;

                return (
                  <tr key={stu.id} className="hover:bg-white/[0.02]">
                    <td className="sticky left-0 z-10 bg-[#0d0d18] px-3 py-2.5 font-mono font-bold text-purple-300 border-r border-white/10">
                      {stu.rollNo}
                    </td>
                    <td className="sticky left-12 z-10 bg-[#0d0d18] px-3 py-2.5 border-r border-white/10">
                      <p className="font-medium text-white whitespace-nowrap">{stu.name}</p>
                      <p className="text-[10px] text-zinc-500">{stu.academicYear}</p>
                    </td>
                    <td className="px-3 py-2.5 text-center border-r border-white/10 whitespace-nowrap">
                      <span className="rounded-lg bg-sky-500/15 px-2 py-0.5 font-bold text-sky-300">
                        {monthPresent}d ({pct}%)
                      </span>
                    </td>

                    {daysInMonth.map((day) => {
                      const mark = dailyAttendance[day.dateKey]?.[stu.id];
                      const isToday = day.dateKey === todayKey;
                      const isEditable = canEditToday && (isToday || canOverridePast);

                      const badgeClass =
                        mark === 'P'
                          ? 'bg-emerald-500/25 text-emerald-300 border-emerald-500/45'
                          : mark === 'A'
                            ? 'bg-rose-500/25 text-rose-300 border-rose-500/45'
                            : mark === 'L'
                              ? 'bg-amber-500/25 text-amber-300 border-amber-500/45'
                              : isToday
                                ? 'bg-purple-500/15 text-purple-300 border-purple-400/40'
                                : 'bg-white/[0.02] text-zinc-600 border-white/10';

                      return (
                        <td
                          key={day.dateKey}
                          className={`p-1 text-center border-r border-white/5 ${
                            isToday ? 'bg-purple-500/[0.06]' : ''
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleCellTap(day.dateKey, stu.id, mark)}
                            title={
                              isEditable
                                ? `Tap to mark ${stu.name} for ${day.dateKey}`
                                : `Locked (${day.dateKey})`
                            }
                            className={`cell-25d mx-auto flex h-7 w-7 items-center justify-center rounded-lg border text-[11px] font-bold ${badgeClass} ${
                              isEditable ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed opacity-80'
                            }`}
                          >
                            {mark ?? (isToday ? '•' : '')}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </motion.div>
  );
};

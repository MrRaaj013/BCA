import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CalendarCheck, TableProperties } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { usePortal } from '@/context/PortalContext';
import { useSmartBack } from '@/hooks/useSmartBack';
import { AcademicYear } from '@/types';

const YEARS: AcademicYear[] = ['1st Year', '2nd Year', '3rd Year'];

export const AttendancePage: React.FC = () => {
  const { user } = useAuth();
  const { attendance } = usePortal();
  const goBack = useSmartBack('/academics');

  const [selectedYear, setSelectedYear] = useState<AcademicYear>(user?.academicYear ?? '2nd Year');

  const records = attendance.filter((a) => a.academicYear === selectedYear);
  const totalAttended = records.reduce((sum, r) => sum + r.attended, 0);
  const totalClasses = records.reduce((sum, r) => sum + r.total, 0);
  const overall = totalClasses > 0 ? Math.round((totalAttended / totalClasses) * 100) : 0;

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
            <h1 className="font-display text-2xl font-bold text-white">Attendance Analytics</h1>
            <p className="mt-1 text-sm text-zinc-400">
              Subject-wise attendance tracking for BCA {selectedYear} (Sample Demo Records).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/academics/register"
              className="cell-25d neon-btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white"
            >
              <TableProperties className="h-4 w-4" />
              Open 1–60 Monthly Register
            </Link>
            <div className="flex gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-1">
            {YEARS.map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  selectedYear === yr
                    ? 'bg-purple-600 text-white shadow-neon-purple'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {yr}
              </button>
            ))}
          </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Overall Gauge Card */}
        <section className="glass-card flex flex-col items-center justify-center rounded-2xl p-6 text-center lg:col-span-4">
          <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-[10px] border-purple-500/20 bg-white/[0.02] shadow-neon-purple">
            <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="url(#attGrad)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${(overall / 100) * 326.7} 326.7`}
              />
              <defs>
                <linearGradient id="attGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>
            </svg>
            <div>
              <p className="font-display text-3xl font-bold text-white">{overall}%</p>
              <p className="text-xs text-zinc-400">Overall</p>
            </div>
          </div>

          <p className="mt-4 text-sm font-semibold text-white">
            {totalAttended} / {totalClasses} Classes Attended
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            {overall >= 75
              ? 'Eligible for Semester Examinations (≥ 75%)'
              : 'Attention required: Below 75% threshold'}
          </p>
        </section>

        {/* Subject Breakdown */}
        <section className="glass-card rounded-2xl p-6 lg:col-span-8">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <CalendarCheck className="h-4 w-4 text-sky-400" />
            <h2 className="font-display text-base font-semibold text-white">
              Subject-Wise Breakdown ({selectedYear})
            </h2>
          </div>

          <div className="mt-4 space-y-4">
            {records.map((rec) => {
              const pct = Math.round((rec.attended / rec.total) * 100);
              return (
                <div key={rec.id} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <div>
                      <span className="font-medium text-white">{rec.subjectName}</span>
                      <span className="ml-2 text-xs text-zinc-500">({rec.subjectCode})</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-zinc-400">
                        {rec.attended}/{rec.total}
                      </span>
                      <span
                        className={`font-bold ${
                          pct >= 75 ? 'text-emerald-400' : 'text-amber-400'
                        }`}
                      >
                        {pct}%
                      </span>
                    </div>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-purple-500 via-indigo-500 to-sky-400 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </motion.div>
  );
};

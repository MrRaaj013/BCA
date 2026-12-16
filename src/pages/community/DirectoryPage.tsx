import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Search, Users } from 'lucide-react';
import { EmptyState } from '@/components/StatusViews';
import { usePortal } from '@/context/PortalContext';
import { useSmartBack } from '@/hooks/useSmartBack';
import { AcademicYear } from '@/types';

export const DirectoryPage: React.FC = () => {
  const { directoryUsers } = usePortal();
  const goBack = useSmartBack('/community');

  const [query, setQuery] = useState('');
  const [yearFilter, setYearFilter] = useState<AcademicYear | 'All'>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return directoryUsers.filter((u) => {
      if (yearFilter !== 'All' && u.academicYear !== yearFilter) return false;
      if (!q) return true;
      return (
        u.fullName.toLowerCase().includes(q) ||
        u.enrollmentNo.toLowerCase().includes(q) ||
        u.skills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [directoryUsers, query, yearFilter]);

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
            <h1 className="font-display text-2xl font-bold text-white">Student Directory</h1>
            <p className="mt-1 text-sm text-zinc-400">
              Browse BCA peers & faculty mentors across 1st, 2nd & 3rd Year (Demo Profiles).
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-500/30 bg-sky-500/15 text-sky-300">
            <Users className="h-6 w-6" />
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-12">
          <div className="relative sm:col-span-8">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, enrollment ID, or skill..."
              className="input-glass pl-10"
            />
          </div>
          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value as AcademicYear | 'All')}
            aria-label="Filter directory by year"
            className="input-glass bg-[#0d0d17] sm:col-span-4"
          >
            <option value="All">All Years</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No matching members" description="Try adjusting your search or year filter." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((member) => (
            <div key={member.id} className="glass-card-hover rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-sky-500 text-lg font-bold text-white">
                  {member.fullName.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-semibold text-white">
                    {member.fullName}
                  </p>
                  <p className="truncate text-xs text-purple-300">
                    {member.role === 'student' ? `BCA ${member.academicYear}` : member.role.toUpperCase()}
                  </p>
                  <p className="truncate text-[11px] font-mono text-zinc-400">
                    {member.enrollmentNo}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-zinc-400 line-clamp-2">
                {member.bio}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {member.skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

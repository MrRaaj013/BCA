import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Megaphone, Pin, Search } from 'lucide-react';
import { EmptyState } from '@/components/StatusViews';
import { usePortal } from '@/context/PortalContext';
import { useSmartBack } from '@/hooks/useSmartBack';
import { NoticeItem } from '@/types';

export const NoticesPage: React.FC = () => {
  const { notices } = usePortal();
  const goBack = useSmartBack('/community');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | NoticeItem['category']>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notices.filter((n) => {
      if (category !== 'All' && n.category !== category) return false;
      if (!q) return true;
      return n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q);
    });
  }, [notices, query, category]);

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
            <h1 className="font-display text-2xl font-bold text-white">Notice Board</h1>
            <p className="mt-1 text-sm text-zinc-400">
              Latest announcements, exam schedules & academic circulars (Sample Demo Notices).
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/15 text-purple-300">
            <Megaphone className="h-6 w-6" />
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-12">
          <div className="relative sm:col-span-8">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search notices..."
              className="input-glass pl-10"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as typeof category)}
            aria-label="Filter notices by category"
            className="input-glass bg-[#0d0d17] sm:col-span-4"
          >
            <option value="All">All Categories</option>
            <option value="Exam">Exam</option>
            <option value="Academic">Academic</option>
            <option value="Event">Event</option>
            <option value="General">General</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No notices found" description="Try another search keyword or category." />
      ) : (
        <div className="space-y-3">
          {filtered.map((notice) => (
            <article
              key={notice.id}
              className="glass-card-hover rounded-2xl p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/15 text-center">
                    <span className="text-xs font-bold text-white leading-none">
                      {notice.dateLabel.split(' ')[0]}
                    </span>
                    <span className="mt-0.5 text-[10px] uppercase text-purple-300">
                      {notice.dateLabel.split(' ')[1] ?? 'MAY'}
                    </span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-purple-500/20 px-2 py-0.5 text-[10px] font-semibold text-purple-300">
                        {notice.category}
                      </span>
                      <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-zinc-300">
                        {notice.targetYear}
                      </span>
                      {notice.isPinned && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-sky-300">
                          <Pin className="h-3 w-3" /> Pinned
                        </span>
                      )}
                    </div>
                    <h2 className="mt-1.5 font-display text-base font-semibold text-white">
                      {notice.title}
                    </h2>
                  </div>
                </div>
                {notice.isNew && (
                  <span className="rounded-md bg-purple-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                    New
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{notice.content}</p>
              <p className="mt-3 text-xs text-zinc-500">
                Posted by {notice.authorName} • {notice.createdAt}
              </p>
            </article>
          ))}
        </div>
      )}
    </motion.div>
  );
};

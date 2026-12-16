import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FolderKanban, Megaphone, UploadCloud, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortal } from '@/context/PortalContext';

export const CommunityHubPage: React.FC = () => {
  const { notices, materials, directoryUsers, projects } = usePortal();

  const cards = [
    {
      title: 'Notice Board',
      desc: 'Official exam schedules, department updates, and event announcements.',
      count: `${notices.length} notices`,
      to: '/community/notices',
      icon: Megaphone,
      accent: 'text-purple-300 bg-purple-500/15 border-purple-500/30',
    },
    {
      title: 'Notes Sharing (Upload & Download)',
      desc: 'Upload PDF, DOC, or PPT study materials (max 20 MB) and download peer notes.',
      count: `${materials.filter((m) => m.approved).length} shared files`,
      to: '/community/sharing',
      icon: UploadCloud,
      accent: 'text-sky-300 bg-sky-500/15 border-sky-500/30',
    },
    {
      title: 'Student Directory',
      desc: 'Connect with BCA 1st, 2nd & 3rd Year peers and faculty mentors.',
      count: `${directoryUsers.length} members`,
      to: '/community/directory',
      icon: Users,
      accent: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30',
    },
    {
      title: 'Student Portfolio & Projects',
      desc: 'Explore student-built web apps, algorithms, and capstone projects.',
      count: `${projects.length} projects`,
      to: '/community/portfolio',
      icon: FolderKanban,
      accent: 'text-violet-300 bg-violet-500/15 border-violet-500/30',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div className="glass-card neon-border-purple rounded-3xl p-6">
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Student Community
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Collaborate across BCA cohorts: share notes, check notices, and showcase your projects.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.to}
              to={card.to}
              className="glass-card-hover flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${card.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium text-zinc-400">{card.count}</span>
                </div>
                <h2 className="mt-4 font-display text-lg font-semibold text-white">
                  {card.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{card.desc}</p>
              </div>
              <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-purple-300">
                <span>Open Section</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
};

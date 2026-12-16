import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Clock, Home, Mail, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortal } from '@/context/PortalContext';
import { useSmartBack } from '@/hooks/useSmartBack';
import { TeamMemberKey } from '@/types';

export const TeamProfilePage: React.FC<{ memberKey: TeamMemberKey }> = ({ memberKey }) => {
  const { teamProfiles } = usePortal();
  const goBack = useSmartBack('/college');
  const profile = teamProfiles[memberKey];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Top Action Bar: Back & Home */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={goBack}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <Link
          to="/dashboard"
          className="neon-btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white"
        >
          <Home className="h-4 w-4" />
          Home
        </Link>
      </div>

      {/* Large Portrait Profile Card */}
      <section className="glass-card neon-border-purple rounded-3xl p-6 sm:p-8">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <div className="flex justify-center md:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-purple-500/40 p-1.5 shadow-neon-purple bg-white/[0.03]">
              <img
                src={profile.portraitUrl}
                alt={profile.name}
                className="h-64 w-64 rounded-2xl object-cover sm:h-72 sm:w-72"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-[11px] font-semibold text-sky-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Fictional Demo Profile • Editable via teamConfig.ts</span>
            </div>

            <div>
              <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
                {profile.name}
              </h1>
              <p className="mt-1 text-base font-semibold text-purple-300">
                {profile.designation}
              </p>
              <p className="mt-0.5 text-sm text-zinc-400">
                {profile.department} • {profile.institution}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-zinc-300">{profile.description}</p>

            <div className="space-y-2 pt-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Key Highlights
              </p>
              {profile.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-zinc-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-zinc-300">
                <Mail className="h-4 w-4 shrink-0 text-purple-400" />
                <span className="truncate">{profile.email}</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-zinc-300">
                <Clock className="h-4 w-4 shrink-0 text-sky-400" />
                <span className="truncate">{profile.officeHours}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

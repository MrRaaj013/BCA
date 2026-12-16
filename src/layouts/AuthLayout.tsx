import React from 'react';
import novaCrest from '@/assets/nova-crest.svg';
import { CloudBackdrop } from '@/components/CloudBackdrop';
import { COLLEGE_INFO_CONFIG } from '@/data/teamConfig';

export const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-10">
      <CloudBackdrop />

      <div className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-12">
        {/* Left Branding Hero (matches reference design) */}
        <div className="flex flex-col items-center text-center lg:col-span-6">
          <div className="relative mb-5 flex h-28 w-28 items-center justify-center rounded-3xl border border-purple-500/30 bg-white/[0.03] p-3 shadow-neon-purple">
            <img src={novaCrest} alt="NOVA SU College Crest" className="h-full w-full object-contain" />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-300">
            <span>{COLLEGE_INFO_CONFIG.editionName} EDITION</span>
            <span>•</span>
            <span>DEMO PORTAL</span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-bold tracking-[0.14em] text-white sm:text-5xl">
            {COLLEGE_INFO_CONFIG.portalName}
          </h1>
          <p className="mt-1.5 text-lg font-semibold tracking-widest text-zinc-200">
            SU COLLEGE
          </p>
          <p className="mt-1 text-sm font-medium tracking-[0.22em] text-purple-300">
            BCA STUDENT PORTAL
          </p>

          <div className="mt-5 flex items-center gap-3 text-xs tracking-wider text-zinc-400">
            <span className="h-px w-8 bg-white/20" />
            <span>{COLLEGE_INFO_CONFIG.tagline}</span>
            <span className="h-px w-8 bg-white/20" />
          </div>
        </div>

        {/* Right Glass Card */}
        <div className="lg:col-span-6">{children}</div>
      </div>
    </div>
  );
};

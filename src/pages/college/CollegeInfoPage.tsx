import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Building2,
  CalendarCheck,
  Eye,
  FileText,
  Lock,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import suCampus from '@/assets/su-campus.svg';
import { usePortal } from '@/context/PortalContext';
import { COLLEGE_INFO_CONFIG } from '@/data/teamConfig';

export const CollegeInfoPage: React.FC = () => {
  const { teamProfiles } = usePortal();

  const teamList = [
    teamProfiles.teacher,
    teamProfiles.principal,
    teamProfiles.developer,
  ];

  const features = [
    { label: 'Secure Login', icon: Lock },
    { label: 'Separate Pages', icon: FileText },
    { label: 'Mobile Friendly', icon: Smartphone },
    { label: 'Premium UI/UX', icon: ShieldCheck },
    { label: 'Syllabus (1st–3rd)', icon: BookOpen },
    { label: 'Attendance Track', icon: CalendarCheck },
    { label: 'Notice Board', icon: Megaphone },
    { label: 'Notes & Sharing', icon: UploadCloud },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* About RAAJ BCA & SU College */}
      <section className="glass-card neon-border-purple rounded-3xl p-6 sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/15 px-3 py-1 text-[11px] font-semibold text-purple-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>About {COLLEGE_INFO_CONFIG.editionName} BCA • {COLLEGE_INFO_CONFIG.portalName}</span>
            </span>

            <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
              {COLLEGE_INFO_CONFIG.collegeName}
            </h1>
            <p className="text-sm font-medium text-purple-300">
              {COLLEGE_INFO_CONFIG.departmentName}
            </p>
            <p className="text-sm leading-relaxed text-zinc-300">
              {COLLEGE_INFO_CONFIG.aboutText}
            </p>
            <p className="text-xs text-zinc-400">
              * All institutional, faculty, and student details in this portal are clearly labeled demonstration data.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10 shadow-neon-purple">
              <img src={suCampus} alt="SU College Campus" className="h-48 w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* College Team (Principal, Class Teacher, Developer) */}
      <section className="glass-card rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-white">College Team</h2>
            <p className="text-xs text-zinc-400">
              Leadership, faculty coordination, and student engineering (Fictional Demo Profiles)
            </p>
          </div>
          <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-sky-300">
            Demo Profiles
          </span>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {teamList.map((member) => (
            <div
              key={member.key}
              className="glass-card-hover flex flex-col justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <img
                  src={member.portraitUrl}
                  alt={member.name}
                  className="h-20 w-20 shrink-0 rounded-2xl border border-purple-500/30 object-cover shadow-neon-purple"
                />
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-300">
                    {member.key === 'teacher'
                      ? 'Class Teacher'
                      : member.key === 'principal'
                        ? 'Principal'
                        : 'Developer'}
                  </span>
                  <h3 className="mt-0.5 truncate font-display text-lg font-bold text-white">
                    {member.name}
                  </h3>
                  <p className="truncate text-xs text-zinc-400">{member.shortSubtitle}</p>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-zinc-400 line-clamp-2">
                {member.description}
              </p>

              <Link
                to={member.route}
                className="neon-btn-primary mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl py-2 text-xs font-semibold text-white"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>View Profile</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Website Features */}
      <section className="glass-card rounded-2xl p-6">
        <h2 className="font-display text-lg font-bold text-white text-center">
          Portal Features
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.label}
                className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300 border border-purple-500/30">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-zinc-200">{feat.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Section */}
      <section className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <Building2 className="h-5 w-5 text-sky-400" />
          <h2 className="font-display text-lg font-semibold text-white">
            Contact & Campus Helpdesk (Demo)
          </h2>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
            <div>
              <p className="text-xs font-semibold text-white">Email</p>
              <p className="mt-0.5 text-xs text-zinc-400">{COLLEGE_INFO_CONFIG.contactEmail}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
            <div>
              <p className="text-xs font-semibold text-white">Phone</p>
              <p className="mt-0.5 text-xs text-zinc-400">{COLLEGE_INFO_CONFIG.contactPhone}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <div>
              <p className="text-xs font-semibold text-white">Campus</p>
              <p className="mt-0.5 text-xs text-zinc-400">{COLLEGE_INFO_CONFIG.address}</p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

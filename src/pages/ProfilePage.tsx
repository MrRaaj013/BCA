import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Save, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useSmartBack } from '@/hooks/useSmartBack';
import { AcademicYear } from '@/types';

export const ProfilePage: React.FC = () => {
  const { user, updateCurrentUser } = useAuth();
  const goBack = useSmartBack('/dashboard');

  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [academicYear, setAcademicYear] = useState<AcademicYear>(user?.academicYear ?? '2nd Year');
  const [bio, setBio] = useState(user?.bio ?? '');
  const [skillsInput, setSkillsInput] = useState((user?.skills ?? []).join(', '));
  const [githubUrl, setGithubUrl] = useState(user?.githubUrl ?? '');
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaved(false);

    if (fullName.trim().length < 3) {
      setError('Full name must be at least 3 characters.');
      return;
    }

    const skills = skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    updateCurrentUser({
      fullName: fullName.trim(),
      academicYear,
      bio: bio.trim(),
      skills,
      githubUrl: githubUrl.trim() || undefined,
    });
    setSaved(true);
  };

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

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-blue-500 text-2xl font-bold text-white shadow-neon-purple">
            {user?.fullName?.charAt(0) ?? 'S'}
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-white">{user?.fullName}</h1>
            <p className="text-xs text-purple-300">
              {user?.enrollmentNo} • {user?.role?.toUpperCase()} • BCA {user?.academicYear}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <User className="h-4 w-4 text-purple-400" />
          <h2 className="font-display text-base font-semibold text-white">Edit Profile</h2>
        </div>

        {error && (
          <p className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs text-rose-300">
            {error}
          </p>
        )}
        {saved && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            <span>Profile updated and saved locally.</span>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-300">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="input-glass"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-300">Academic Year</label>
            <select
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value as AcademicYear)}
              className="input-glass bg-[#0d0d17]"
            >
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-300">Bio</label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="input-glass"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-300">
              Skills (comma separated)
            </label>
            <input
              type="text"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              className="input-glass"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-300">GitHub URL</label>
            <input
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/username"
              className="input-glass"
            />
          </div>
        </div>

        <button
          type="submit"
          className="neon-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white"
        >
          <Save className="h-4 w-4" />
          Save Changes
        </button>
      </form>
    </motion.div>
  );
};

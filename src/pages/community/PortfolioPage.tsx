import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ExternalLink,
  FolderKanban,
  Github,
  Heart,
  Plus,
  Search,
  Sparkles,
} from 'lucide-react';
import { EmptyState } from '@/components/StatusViews';
import { useAuth } from '@/context/AuthContext';
import { usePortal } from '@/context/PortalContext';
import { useSmartBack } from '@/hooks/useSmartBack';

export const PortfolioPage: React.FC = () => {
  const { user } = useAuth();
  const { projects, addProject, toggleProjectLike } = usePortal();
  const goBack = useSmartBack('/community');

  const [query, setQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [techInput, setTechInput] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.studentName.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
    );
  }, [projects, query]);

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (title.trim().length < 3) {
      setFormError('Project title must be at least 3 characters.');
      return;
    }
    if (description.trim().length < 10) {
      setFormError('Please write a short description (at least 10 characters).');
      return;
    }

    const techStack = techInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    addProject({
      studentId: user?.id ?? 'demo-stu',
      studentName: user?.fullName ?? 'Student',
      enrollmentNo: user?.enrollmentNo ?? 'SUC-BCA-DEMO',
      academicYear: user?.academicYear ?? '2nd Year',
      title: title.trim(),
      description: description.trim(),
      techStack: techStack.length > 0 ? techStack : ['React', 'TypeScript'],
      repoUrl: repoUrl.trim() || undefined,
      featured: false,
    });

    setTitle('');
    setDescription('');
    setTechInput('');
    setRepoUrl('');
    setShowAddForm(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Header + Personal Portfolio Summary */}
      <div className="glass-card neon-border-purple rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={goBack}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>

          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="neon-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" />
            {showAddForm ? 'Close Form' : 'Showcase Project'}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">
              Student Portfolio & Projects Showcase
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              {user?.fullName} • {user?.enrollmentNo} • {user?.attendanceRate}% Attendance •{' '}
              {user?.notesSharedCount} Notes Shared
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/15 text-purple-300">
            <FolderKanban className="h-6 w-6" />
          </div>
        </div>

        <div className="relative mt-5">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects by title, student, or tech stack (e.g. React, Python)..."
            className="input-glass pl-10"
          />
        </div>
      </div>

      {/* Add Project Form */}
      {showAddForm && (
        <form onSubmit={handleAddProject} className="glass-card neon-border-blue rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-base font-semibold text-white">
            Submit Your Project to Community Showcase
          </h2>
          {formError && (
            <p className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
              {formError}
            </p>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">Project Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Campus Library Tracker"
                className="input-glass"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Tech Stack (comma separated)
              </label>
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                placeholder="React, TypeScript, Tailwind"
                className="input-glass"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-300">Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What problem does your project solve?"
              className="input-glass"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-300">
              GitHub / Repository URL (Optional)
            </label>
            <input
              type="url"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              placeholder="https://github.com/..."
              className="input-glass"
            />
          </div>
          <button
            type="submit"
            className="neon-btn-primary rounded-xl px-5 py-2 text-xs font-semibold text-white"
          >
            Publish Project
          </button>
        </form>
      )}

      {/* Projects Grid */}
      {filtered.length === 0 ? (
        <EmptyState title="No projects match your search" description="Try another keyword or add your own project!" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((proj) => (
            <article
              key={proj.id}
              className="glass-card-hover flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-purple-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-purple-300">
                    {proj.academicYear}
                  </span>
                  {proj.featured && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-300">
                      <Sparkles className="h-3 w-3" /> Featured
                    </span>
                  )}
                </div>

                <h2 className="mt-3 font-display text-lg font-bold text-white">{proj.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">{proj.description}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {proj.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3">
                <div className="text-xs text-zinc-400">
                  By <span className="font-medium text-zinc-200">{proj.studentName}</span>
                </div>
                <div className="flex items-center gap-2">
                  {proj.repoUrl && (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-300 hover:bg-white/10"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Code
                    </a>
                  )}
                  {proj.demoUrl && (
                    <a
                      href={proj.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-300 hover:bg-white/10"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Demo
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleProjectLike(proj.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
                  >
                    <Heart className="h-3.5 w-3.5" />
                    {proj.likes}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </motion.div>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, CalendarCheck, Clock, FileText, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortal } from '@/context/PortalContext';
import { TimetableSlot } from '@/types';

const DAYS: TimetableSlot['day'][] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const AcademicCenterPage: React.FC = () => {
  const { timetable, materials } = usePortal();
  const [selectedDay, setSelectedDay] = useState<TimetableSlot['day']>('Mon');

  const daySlots = timetable.filter((t) => t.day === selectedDay);

  const yearCards = [
    {
      year: '1st Year',
      route: '/academics/1st-year',
      semesters: 'Semester I & II',
      highlights: 'C Programming, Computer Fundamentals, Discrete Maths, Web Basics',
      count: materials.filter((m) => m.academicYear === '1st Year' && m.approved).length,
    },
    {
      year: '2nd Year',
      route: '/academics/2nd-year',
      semesters: 'Semester III & IV',
      highlights: 'DBMS, Operating Systems, Data Structures, C++ & Web Tech',
      count: materials.filter((m) => m.academicYear === '2nd Year' && m.approved).length,
    },
    {
      year: '3rd Year',
      route: '/academics/3rd-year',
      semesters: 'Semester V & VI',
      highlights: 'Computer Networks, Software Engineering, Cloud & Major Project',
      count: materials.filter((m) => m.academicYear === '3rd Year' && m.approved).length,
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
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/15 px-3 py-1 text-[11px] font-semibold text-purple-300">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Academic Center • Sample Curriculum</span>
            </span>
            <h1 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              BCA Academic Hub
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Explore year-wise courses, sample syllabus PDFs, subject notes, and attendance analytics.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/academics/syllabus"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/10"
            >
              <BookOpen className="h-4 w-4 text-purple-400" />
              Syllabus
            </Link>
            <Link
              to="/academics/notes"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/10"
            >
              <FileText className="h-4 w-4 text-sky-400" />
              Download Center
            </Link>
            <Link
              to="/academics/attendance"
              className="neon-btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white"
            >
              <CalendarCheck className="h-4 w-4" />
              Attendance
            </Link>
          </div>
        </div>
      </div>

      {/* Year Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {yearCards.map((card) => (
          <Link
            key={card.route}
            to={card.route}
            className="glass-card-hover flex flex-col justify-between rounded-2xl p-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-purple-500/20 px-2.5 py-1 text-xs font-semibold text-purple-300">
                  {card.semesters}
                </span>
                <span className="text-xs text-zinc-400">{card.count} files</span>
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-white">BCA {card.year}</h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">{card.highlights}</p>
            </div>
            <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-purple-300">
              <span>Open {card.year}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>

      {/* Interactive Timetable */}
      <section className="glass-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <Clock className="h-5 w-5 text-sky-400" />
            <div>
              <h2 className="font-display text-lg font-semibold text-white">
                Class Timetable (Sample – 2nd Year)
              </h2>
              <p className="text-xs text-zinc-400">Select a weekday to view scheduled sessions</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {DAYS.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  selectedDay === day
                    ? 'bg-purple-600 text-white shadow-neon-purple'
                    : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {daySlots.map((slot) => (
            <div
              key={slot.id}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-white">{slot.subject}</p>
                <p className="text-xs text-zinc-400">
                  {slot.faculty} • {slot.room}
                </p>
              </div>
              <span className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-xs font-medium text-sky-300">
                {slot.time}
              </span>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

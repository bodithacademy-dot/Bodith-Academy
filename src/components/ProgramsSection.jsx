import React, { useState, useMemo } from 'react';
import { PROGRAMS_DATA } from '../data/programs';
import ProgramCard from './ProgramCard';
import Reveal from './Reveal';

const QUICK_FILTER_PILLS = [
  { id: 'all', label: 'All Programs' },
  { id: 'foundation', label: 'Grades 6–8 Foundation' },
  { id: 'secondary', label: 'Grades 9–10 Board' },
  { id: 'senior', label: 'Grades 11–12 Advanced' },
  { id: 'cbse', label: 'CBSE Focus' },
  { id: 'icse', label: 'ICSE / ISC' },
  { id: 'igcse', label: 'Cambridge IGCSE' },
  { id: 'biology', label: 'Biology' },
  { id: 'economics', label: 'Economics' },
];

export default function ProgramsSection({ onSelectProgramForDemo }) {
  const [activePill, setActivePill] = useState('all');

  // Filter programs based on quick pill tags
  const filteredPrograms = useMemo(() => {
    return PROGRAMS_DATA.filter((prog) => {
      // Quick Category Pill
      if (activePill === 'foundation') {
        return prog.grades.some((g) => ['6', '7', '8'].includes(g));
      }
      if (activePill === 'secondary') {
        return prog.grades.some((g) => ['9', '10'].includes(g));
      }
      if (activePill === 'senior') {
        return prog.grades.some((g) => ['11', '12'].includes(g));
      }
      if (activePill === 'cbse') {
        return prog.curriculums.includes('CBSE');
      }
      if (activePill === 'icse') {
        return prog.curriculums.includes('ICSE');
      }
      if (activePill === 'igcse') {
        return prog.curriculums.includes('IGCSE');
      }
      if (activePill === 'biology') {
        return prog.subjects.some((s) => s.toLowerCase().includes('biology'));
      }
      if (activePill === 'economics') {
        return prog.subjects.some((s) => s.toLowerCase() === 'economics');
      }

      return true;
    });
  }, [activePill]);

  return (
    <section id="programs" className="py-20 bg-[#FAF9F5] border-t border-slate-200/60">
      <div className="container-custom">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <span className="section-tag">Targeted Academic Cohorts</span>
            <h2 className="section-title">
              Programs & Tuition Batches
            </h2>
            <p className="section-description">
              Carefully structured syllabi designed for concept clarity, continuous assessment, and board exam success. Taught in 1-on-1 sessions or micro-batches of up to 6 students.
            </p>
          </div>

          <div className="text-xs text-slate-500 bg-white border border-slate-200/80 px-3.5 py-2 rounded-xl shrink-0 self-start md:self-end">
            <span className="font-semibold text-slate-700">Live Demonstrations:</span> Real-time whiteboards & weekly diagnostic tests
          </div>
        </div>

        {/* Quick Filter Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {QUICK_FILTER_PILLS.map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setActivePill(pill.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${activePill === pill.id
                ? 'bg-[#172B4D] text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-[#EEF2F7] hover:text-[#172B4D]'
                }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        {/* Program Cards Grid */}
        {filteredPrograms.length > 0 ? (
          <div
            key={activePill}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 animate-filter-in"
          >
            {filteredPrograms.map((prog, idx) => (
              <Reveal key={prog.id} variant="fade-up" delay={idx * 70} className="h-full">
                <ProgramCard
                  program={prog}
                  onEnquire={onSelectProgramForDemo}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          /* Helpful Empty State */
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#EEF2F7] text-[#172B4D] flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>
            <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">
              No exact program matches these criteria
            </h3>
            <p className="text-sm text-slate-500 mb-6">
              We offer bespoke 1-on-1 personalized tracks for custom curriculum mixes or unusual subject combinations. Let our counselors configure a syllabus for you.
            </p>
            <a
              href="#book-demo"
              className="btn-primary text-xs"
            >
              Request Custom 1-on-1 Class
            </a>
          </div>
        )}

      </div>
    </section>
  );
}

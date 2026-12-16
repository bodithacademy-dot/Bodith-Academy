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
];

export default function ProgramsSection({ activeFinderFilters, onSelectProgramForDemo }) {
  const [activePill, setActivePill] = useState('all');

  // Filter programs based on both course finder inputs and quick pill tags
  const filteredPrograms = useMemo(() => {
    return PROGRAMS_DATA.filter((prog) => {
      // 1. Course Finder Filter: Grade
      if (activeFinderFilters.grade) {
        if (!prog.grades.includes(activeFinderFilters.grade)) {
          return false;
        }
      }

      // 2. Course Finder Filter: Curriculum
      if (activeFinderFilters.curriculum) {
        const target = activeFinderFilters.curriculum.toLowerCase();
        const matches = prog.curriculums.some((c) => {
          const item = c.toLowerCase();
          return item === target || item.includes(target) || target.includes(item);
        });
        if (!matches) {
          return false;
        }
      }

      // 3. Course Finder Filter: Subject
      if (activeFinderFilters.subject) {
        const hasSubject = prog.subjects.some((s) =>
          s.toLowerCase().includes(activeFinderFilters.subject.toLowerCase())
        );
        if (!hasSubject) return false;
      }

      // 4. Quick Category Pill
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

      return true;
    });
  }, [activeFinderFilters, activePill]);

  const hasActiveFinderFilters = 
    Boolean(activeFinderFilters.grade || activeFinderFilters.curriculum || activeFinderFilters.subject);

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
              Carefully structured syllabi designed for concept clarity, continuous assessment, and board exam success. Taught in micro-batches of max 6 students or 1-on-1.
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
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activePill === pill.id
                  ? 'bg-[#172B4D] text-white shadow-md'
                  : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-[#EEF2F7] hover:text-[#172B4D]'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        {/* Active Filters Summary if Set */}
        {hasActiveFinderFilters && (
          <div className="mb-6 p-3.5 bg-[#FFF6ED] border border-[#F28C28]/30 rounded-xl flex items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2 text-[#172B4D] flex-wrap">
              <span className="font-bold">Active Course Finder Filter:</span>
              {activeFinderFilters.grade && (
                <span className="bg-white px-2 py-0.5 rounded border border-[#F28C28]/40 font-semibold">
                  Grade {activeFinderFilters.grade}
                </span>
              )}
              {activeFinderFilters.curriculum && (
                <span className="bg-white px-2 py-0.5 rounded border border-[#F28C28]/40 font-semibold">
                  {activeFinderFilters.curriculum.toLowerCase().includes('board') || activeFinderFilters.curriculum.toLowerCase().includes('curriculum')
                    ? activeFinderFilters.curriculum
                    : `${activeFinderFilters.curriculum} Board`}
                </span>
              )}
              {activeFinderFilters.subject && (
                <span className="bg-white px-2 py-0.5 rounded border border-[#F28C28]/40 font-semibold">
                  {activeFinderFilters.subject}
                </span>
              )}
            </div>
            <span className="text-slate-600 font-medium whitespace-nowrap">
              Showing {filteredPrograms.length} matching courses
            </span>
          </div>
        )}

        {/* Program Cards Grid */}
        {filteredPrograms.length > 0 ? (
          <div
            key={`${activePill}-${activeFinderFilters.grade}-${activeFinderFilters.curriculum}-${activeFinderFilters.subject}`}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-filter-in"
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

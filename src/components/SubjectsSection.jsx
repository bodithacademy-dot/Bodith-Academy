import React from 'react';
import { SUBJECTS_DATA } from '../data/subjects';
import Reveal from './Reveal';

export default function SubjectsSection({ onSelectSubjectFilter }) {
  const handleSubjectClick = (subjectName) => {
    onSelectSubjectFilter(subjectName);
    const progEl = document.getElementById('programs');
    if (progEl) {
      progEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderSubjectIcon = (iconName) => {
    switch (iconName) {
      case 'Sigma':
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 7V4H6l7 8-7 8h12v-3" />
          </svg>
        );
      case 'Atom':
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="1" />
            <path d="M20.2 20.2c2.4-2.4 2.4-6.3 0-8.7L12 3.3 3.8 11.5c-2.4 2.4-2.4 6.3 0 8.7s6.3 2.4 8.7 0l7.7-7.7" />
            <path d="M3.8 3.8c-2.4 2.4-2.4 6.3 0 8.7L12 20.7l8.2-8.2c2.4-2.4 2.4-6.3 0-8.7s-6.3-2.4-8.7 0L3.8 3.8z" />
          </svg>
        );
      case 'FlaskConical':
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 2v7.31L4.1 19.4A2 2 0 0 0 5.8 22h12.4a2 2 0 0 0 1.7-2.6L14 9.31V2" />
            <path d="M8.5 2h7" />
            <path d="M14 9.3a6.5 6.5 0 1 1-4 0" />
          </svg>
        );
      case 'Leaf':
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s-8-6-8-12a8 8 0 0 1 16 0c0 6-8 12-8 12z" />
            <path d="M12 10c0 0 2-3 5-3" />
            <path d="M12 14c0 0-2 2-5 2" />
            <line x1="12" y1="10" x2="12" y2="22" />
          </svg>
        );
      case 'Globe2':
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
            <path d="M2 12h20" />
          </svg>
        );
      default:
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2v20" />
          </svg>
        );
    }
  };

  return (
    <section id="subjects" className="py-20 bg-white border-b border-slate-200/60">
      <div className="container-custom">
        
        {/* Section Header */}
        <Reveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-tag">Academic Disciplines</span>
          <h2 className="section-title">
            Subjects We Teach
          </h2>
          <p className="section-description mx-auto">
            Deep conceptual mastery across our four core STEM & life-science pillars. Designed to eliminate exam anxiety and cultivate genuine curiosity.
          </p>
        </Reveal>

        {/* 4 Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SUBJECTS_DATA.map((subject, idx) => (
            <Reveal key={subject.id} variant="fade-up" delay={idx * 80} className="h-full">
            <div
              className="flex flex-col h-full rounded-2xl border border-slate-200/90 hover:border-[#F28C28]/40 bg-[#FAF9F5] p-6 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group"
            >
              {/* Subject Image Thumbnail */}
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-5 bg-slate-200">
                <img
                  src={subject.image}
                  alt={subject.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />

                {/* Subject Floating Icon */}
                <div className="absolute bottom-3 left-3 w-10 h-10 rounded-lg bg-white/95 text-[#172B4D] border border-[#F28C28]/25 flex items-center justify-center shadow-md backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  {renderSubjectIcon(subject.icon)}
                </div>

                <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#172B4D]/85 text-white backdrop-blur-sm">
                  {subject.grades}
                </div>
              </div>

              {/* Title & Tagline */}
              <h3 className="font-heading text-xl font-bold text-[#172B4D] mb-1 group-hover:text-[#D97212] transition-colors">
                {subject.name}
              </h3>
              <p className="text-xs font-semibold text-[#D97212] mb-3">
                {subject.tagline}
              </p>

              {/* Description */}
              <p className="text-sm text-slate-600 mb-4 flex-1 leading-relaxed">
                {subject.description}
              </p>

              {/* Core Topics Checklist */}
              <div className="mb-5 pt-3 border-t border-slate-200/70">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Key Topics Covered:
                </p>
                <ul className="space-y-1 text-xs text-slate-700">
                  {subject.coreTopics.map((topic, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-[#F28C28] font-bold">•</span>
                      <span className="line-clamp-1">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Curricula Note & CTA */}
              <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between gap-2 mt-auto">
                <span className="text-[10px] font-medium text-slate-500">
                  {subject.curriculaCovered}
                </span>

                <button
                  type="button"
                  onClick={() => handleSubjectClick(subject.filterKey || subject.name)}
                  className="text-xs font-bold text-[#172B4D] hover:text-[#D97212] flex items-center gap-1 group-hover:translate-x-1 transition-all"
                >
                  <span>View Courses</span>
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
              </div>

            </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}

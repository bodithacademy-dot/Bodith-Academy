import React from 'react';
import { BRAND_CONFIG } from '../config/constants';

export default function Hero() {
  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden hero-gradient-bg">
      {/* Editorial Decorative Background Accents */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-indigo-200/40 via-violet-200/30 to-amber-100/30 blur-3xl rounded-full -z-10 pointer-events-none" />
      <div className="absolute -top-10 -right-20 w-96 h-96 bg-indigo-300/20 blur-3xl rounded-full -z-10 pointer-events-none" />

      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column (Col 7) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Curriculum Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-indigo-100 shadow-sm text-xs font-semibold text-indigo-900 mb-6 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Admissions Open for 2025–26 Batches</span>
              <span className="text-slate-300">|</span>
              <span className="text-indigo-600 font-bold">{BRAND_CONFIG.BADGE_TEXT}</span>
            </div>

            {/* Expressive Editorial Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[4.15rem] font-extrabold tracking-tight text-slate-900 leading-[1.12] mb-6">
              Learn Better. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700">
                Understand Better.
              </span> <br />
              Achieve Better.
            </h1>

            {/* Supporting Text */}
            <p className="text-lg md:text-xl text-slate-600 font-normal leading-relaxed max-w-xl mb-6">
              Personalized online tuition for Grades 6–12 across CBSE, ICSE, and IGCSE curricula. Build strong concepts, gain confidence, and achieve your academic goals with expert guidance.
            </p>

            {/* Subject Line Indicator */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 py-2 px-3 sm:px-4 rounded-xl bg-slate-100/80 border border-slate-200/70 text-xs sm:text-sm font-medium text-slate-700 mb-8">
              <span className="text-indigo-600 font-semibold uppercase tracking-wider text-[11px]">Core Subjects:</span>
              <span className="font-semibold text-slate-900">Mathematics</span>
              <span className="text-slate-400">·</span>
              <span className="font-semibold text-slate-900">Physics</span>
              <span className="text-slate-400">·</span>
              <span className="font-semibold text-slate-900">Science</span>
              <span className="text-slate-400">·</span>
              <span className="font-semibold text-slate-900">Social Studies</span>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => handleScrollTo('book-demo')}
                className="btn-primary !py-4 !px-8 text-base shadow-indigo-600/30"
              >
                <span>Book a Free Demo</span>
                <svg className="w-5 h-5 ml-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => handleScrollTo('programs')}
                className="btn-secondary !py-4 !px-7 text-base hover:border-indigo-300"
              >
                <span>Explore Programs</span>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>

            {/* Transparent Trust Indicators */}
            <div className="mt-10 pt-6 border-t border-slate-200/80 w-full flex flex-wrap items-center gap-6 sm:gap-10 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span>Zero Obligation 45-Min Demo</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span>Max 6 Students per Cohort</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span>Curriculum Specific Notes</span>
              </div>
            </div>

          </div>

          {/* Right Visual Column (Col 5) — Asymmetric Overlapping Editorial Card Composition */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
            
            {/* Background Decorative Framing */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-100/70 via-white/40 to-amber-100/50 rounded-3xl -rotate-2 -z-10 shadow-lg border border-white/60" />

            {/* Main High-Quality Photograph Container */}
            <div className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white group">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80"
                alt="High school student learning online with tutor via laptop"
                className="w-full h-[440px] sm:h-[480px] object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="eager"
              />
              
              {/* Subtle Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />

              {/* Bottom Card Title Inside Photo */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/90 backdrop-blur-md border border-white/60 shadow-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                    Interactive Online Session
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">Live 2-Way Classroom</span>
                </div>
                <p className="text-xs font-semibold text-slate-800">
                  Focus on First Principles & Conceptual Mastery
                </p>
              </div>
            </div>

            {/* Floating Info Card 1: Batch Size (Top Left) */}
            <div className="absolute -top-5 -left-4 sm:-left-8 p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-xl animate-float-slow z-20 flex items-center gap-3 max-w-[200px]">
              <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">1:6 Cohort or 1:1</p>
                <p className="text-[10px] text-slate-500 leading-tight">Every doubt answered in real time</p>
              </div>
            </div>

            {/* Floating Info Card 2: Conceptual Clarity Index (Bottom Right) */}
            <div className="absolute -bottom-6 -right-4 sm:-right-8 p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-xl animate-float-delayed z-20 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20" />
                  <path d="m17 5-5-3-5 3" />
                  <path d="m17 19-5 3-5-3" />
                  <path d="M2 12h20" />
                  <path d="m5 7-3 5 3 5" />
                  <path d="m19 7 3 5-3 5" />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <p className="text-xs font-bold text-slate-900">Concept-First Focus</p>
                  <span className="text-[9px] text-slate-400 italic">(Curriculum Aligned)</span>
                </div>
                <p className="text-[10px] text-slate-500">CBSE · ICSE · IGCSE Boards</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { BRAND_CONFIG } from '../config/constants';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white border-b border-slate-200/60 overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Image with Overlay Editorial Elements (Col 5) */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FAF9F5] bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1000&q=80"
                alt="Teacher explaining physics and mathematical concepts on interactive tablet"
                className="w-full h-[460px] object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent pointer-events-none" />

              {/* Bottom Quote Inside Image */}
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/80 shadow-lg">
                <p className="text-xs font-semibold text-slate-800 italic mb-1">
                  "When a student understands *why* a formula works, fear turns into curiosity."
                </p>
                <p className="text-[10px] font-bold text-indigo-700 uppercase tracking-wider">
                  — EduNexa Academic Philosophy
                </p>
              </div>
            </div>

            {/* Subtle Floating Stat Card */}
            <div className="absolute -top-4 -right-4 p-4 rounded-xl bg-[#FAF9F5] border border-slate-200/90 shadow-xl hidden sm:flex items-center gap-3 max-w-[220px]">
              <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                1:6
              </div>
              <div className="text-[11px] text-slate-600">
                <span className="font-bold text-slate-900 block">Strict Cohort Cap</span>
                Ensures genuine two-way classroom dialogue
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Text & Values (Col 7) */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start">
            <span className="section-tag">About Our Academy</span>
            <h2 className="section-title">
              Built Around How Young Minds Actually Learn
            </h2>

            <p className="text-base text-slate-600 leading-relaxed mb-6">
              Founded on the belief that traditional overcrowded tuition centers fail students through passive lectures and rote memorization, {BRAND_CONFIG.BRAND_NAME} brings academic rigor into an intimate, interactive online studio environment.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8 w-full">
              
              <div className="p-4 rounded-xl bg-[#FAF9F5] border border-slate-200/80">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm mb-2.5">
                  1
                </div>
                <h4 className="font-heading font-bold text-sm text-slate-900 mb-1">
                  Conceptual Understanding
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We emphasize first-principles derivations and visual models before introducing formulas and past-paper questions.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF9F5] border border-slate-200/80">
                <div className="w-8 h-8 rounded-lg bg-violet-100 text-violet-700 flex items-center justify-center font-bold text-sm mb-2.5">
                  2
                </div>
                <h4 className="font-heading font-bold text-sm text-slate-900 mb-1">
                  Student-Centered Pacing
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Every child's baseline is assessed through diagnostic rubrics so lesson plans match their specific school progression.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF9F5] border border-slate-200/80">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm mb-2.5">
                  3
                </div>
                <h4 className="font-heading font-bold text-sm text-slate-900 mb-1">
                  Board Marking Precision
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Step-by-step guidance on how CBSE, ICSE, and Cambridge examiners allocate marks for diagrams, workings, and units.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF9F5] border border-slate-200/80">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm mb-2.5">
                  4
                </div>
                <h4 className="font-heading font-bold text-sm text-slate-900 mb-1">
                  Active Parent Partnership
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Transparent monthly reviews and direct counselor access ensure parents stay informed without having to chase updates.
                </p>
              </div>

            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#book-demo"
                className="btn-primary text-xs !py-3 !px-6"
              >
                Experience Our Method — Free Demo
              </a>
              <span className="text-xs text-slate-500 font-medium">
                45 minutes · No commitment required
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

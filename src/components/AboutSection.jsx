import React from 'react';
import { BRAND_CONFIG } from '../config/constants';
import completeLogo from '../Asserts/Artboard 1 copy-100.jpg.jpeg';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white border-b border-slate-200/60 overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Large Complete Brand Logo Showcase (Col 5) */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="rounded-3xl bg-white border border-slate-200/80 shadow-2xl p-6 sm:p-10 flex items-center justify-center min-h-[320px] sm:min-h-[400px]">
              <img
                src={completeLogo}
                alt={`${BRAND_CONFIG.BRAND_NAME} — ${BRAND_CONFIG.TAGLINE}`}
                className="w-full h-auto object-contain"
                loading="lazy"
              />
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
                <div className="w-8 h-8 rounded-lg bg-[#EEF2F7] text-[#172B4D] flex items-center justify-center font-bold text-sm mb-2.5">
                  1
                </div>
                <h4 className="font-heading font-bold text-sm text-[#172B4D] mb-1">
                  Conceptual Understanding
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We emphasize first-principles derivations and visual models before introducing formulas and past-paper questions.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF9F5] border border-slate-200/80">
                <div className="w-8 h-8 rounded-lg bg-[#FFF4E8] text-[#D97212] flex items-center justify-center font-bold text-sm mb-2.5">
                  2
                </div>
                <h4 className="font-heading font-bold text-sm text-[#172B4D] mb-1">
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
                <h4 className="font-heading font-bold text-sm text-[#172B4D] mb-1">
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
                <h4 className="font-heading font-bold text-sm text-[#172B4D] mb-1">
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

import React from 'react';
import { BRAND_CONFIG } from '../config/constants';
import completeLogo from '../Asserts/Artboard 1 copy-100.jpg.jpeg';
import Reveal from './Reveal';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white border-b border-slate-200/60 overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Large Complete Brand Logo Showcase (Col 5) */}
          <Reveal variant="fade-scale" className="lg:col-span-5 order-2 lg:order-1 relative">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#172B4D]/8 via-transparent to-[#F28C28]/12 -z-10 blur-sm" aria-hidden="true" />
            <div className="logo-sheen rounded-3xl bg-white border border-slate-200/80 shadow-2xl overflow-hidden hover:shadow-[0_24px_48px_-12px_rgba(23,43,77,0.18)] transition-shadow duration-500">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#172B4D] via-[#244270] to-[#F28C28]" />
              <div className="p-6 sm:p-10 flex items-center justify-center min-h-[300px] sm:min-h-[380px]">
                <img
                  src={completeLogo}
                  alt={`${BRAND_CONFIG.BRAND_NAME} — ${BRAND_CONFIG.TAGLINE}`}
                  className="w-full h-auto object-contain transition-transform duration-500 hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>

          {/* Right Column: Editorial Text & Values (Col 7) */}
          <Reveal variant="fade-up" delay={120} className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start">
            <span className="section-tag">About Our Academy</span>
            <h2 className="section-title">
              Built Around How Young Minds Actually Learn
            </h2>

            <p className="text-base text-slate-600 leading-relaxed mb-6">
              At Bodith Academy, we believe every student deserves personal attention and the right support to succeed. Unlike traditional tuition centers, we focus on interactive online classes, clear explanations, and a better understanding of concepts rather than just memorizing answers.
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

          </Reveal>

        </div>
      </div>
    </section>
  );
}

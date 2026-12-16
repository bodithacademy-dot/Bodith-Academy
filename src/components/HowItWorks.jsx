import React from 'react';
import simpleLogo from '../Asserts/Bodith logo 1.jpeg';
import Reveal from './Reveal';

const STEPS = [
  {
    num: "1",
    title: "Choose Grade & Curriculum",
    description: "Specify your child's current class (Grades 6–12) and syllabus (CBSE, ICSE, or Cambridge IGCSE).",
    highlight: "Custom syllabus alignment"
  },
  {
    num: "2",
    title: "Explore Suitable Programs",
    description: "Browse curated foundation or board cohorts in Math, Physics, Science, or Social Studies.",
    highlight: "Small batches or 1-on-1"
  },
  {
    num: "3",
    title: "Book a Free 45-Min Demo",
    description: "Schedule a complimentary live trial session with an expert educator to experience our interactive whiteboard.",
    highlight: "Zero financial commitment"
  },
  {
    num: "4",
    title: "Connect & Get Started",
    description: "Receive a personalized diagnostic report, finalize your weekly session schedule, and commence learning.",
    highlight: "Flexible time slots"
  }
];

export default function HowItWorks() {
  const handleScrollToDemo = () => {
    const el = document.getElementById('book-demo');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="how-it-works" className="py-20 bg-white border-b border-slate-200/60">
      <div className="container-custom">
        
        {/* Section Header */}
        <Reveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-tag">Smooth Enrollment Journey</span>
          <h2 className="section-title">
            How It Works
          </h2>
          <p className="section-description mx-auto">
            A straightforward, parent-friendly 4-step path from your first enquiry to structured weekly classroom sessions.
          </p>
        </Reveal>

        {/* 4 Connected Process Cards with Desktop Timeline Track */}
        <div className="relative">
          <div className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 border-t-2 border-dashed border-[#F28C28]/45 pointer-events-none z-0" aria-hidden="true" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          
          {STEPS.map((step, index) => (
            <Reveal key={step.num} variant="fade-up" delay={index * 90} className="h-full">
            <div
              className="relative flex flex-col h-full bg-[#FAF9F5] rounded-2xl p-6 border border-slate-200/80 hover:border-[#F28C28]/40 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Step Number Monogram */}
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#172B4D] text-white font-heading font-extrabold text-lg flex items-center justify-center shadow group-hover:bg-[#F28C28] group-hover:text-[#172B4D] group-hover:scale-110 transition-all duration-300">
                  {step.num}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Step 0{step.num}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-heading text-lg font-bold text-[#172B4D] mb-2">
                {step.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4 flex-1">
                {step.description}
              </p>

              {/* Highlight Pill */}
              <div className="pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] font-semibold text-[#172B4D]">
                <svg className="w-3.5 h-3.5 text-[#F28C28]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{step.highlight}</span>
              </div>
            </div>
            </Reveal>
          ))}

        </div>
        </div>

        {/* Bottom CTA Banner */}
        <Reveal variant="fade-up" delay={150} className="mt-12 p-6 rounded-2xl bg-[#EEF2F7]/80 border border-[#172B4D]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-center p-1.5 shrink-0">
              <img
                src={simpleLogo}
                alt="Bodith Academy"
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
            <div>
              <p className="font-heading font-bold text-[#172B4D] text-sm">
                Ready to experience an online class?
              </p>
              <p className="text-xs text-slate-600">
                Zero obligations. Full 45-minute interactive lesson with our senior subject mentor.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleScrollToDemo}
            className="btn-accent !py-2.5 !px-6 text-xs whitespace-nowrap"
          >
            Schedule Free Demo
          </button>
        </Reveal>

      </div>
    </section>
  );
}

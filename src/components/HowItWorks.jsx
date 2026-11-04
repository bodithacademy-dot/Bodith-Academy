import React from 'react';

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
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-tag">Smooth Enrollment Journey</span>
          <h2 className="section-title">
            How It Works
          </h2>
          <p className="section-description mx-auto">
            A straightforward, parent-friendly 4-step path from your first enquiry to structured weekly classroom sessions.
          </p>
        </div>

        {/* 4 Connected Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {STEPS.map((step, index) => (
            <div
              key={step.num}
              className="relative flex flex-col bg-[#FAF9F5] rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow group"
            >
              {/* Step Number Monogram */}
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-slate-900 text-white font-heading font-extrabold text-lg flex items-center justify-center shadow group-hover:bg-indigo-600 transition-colors">
                  {step.num}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Step 0{step.num}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-2">
                {step.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4 flex-1">
                {step.description}
              </p>

              {/* Highlight Pill */}
              <div className="pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] font-semibold text-indigo-700">
                <svg className="w-3.5 h-3.5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{step.highlight}</span>
              </div>
            </div>
          ))}

        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v20" />
                <path d="m17 5-5-3-5 3" />
                <path d="m17 19-5 3-5-3" />
              </svg>
            </div>
            <div>
              <p className="font-heading font-bold text-slate-900 text-sm">
                Ready to experience an online class?
              </p>
              <p className="text-xs text-slate-500">
                Zero obligations. Full 45-minute interactive lesson with our senior subject mentor.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleScrollToDemo}
            className="btn-primary !py-2.5 !px-6 text-xs whitespace-nowrap"
          >
            Schedule Free Demo
          </button>
        </div>

      </div>
    </section>
  );
}

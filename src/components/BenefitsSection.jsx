import React from 'react';
import Reveal from './Reveal';

const BENEFITS = [
  {
    step: "01",
    title: "Experienced Faculty",
    description: "Learn from experienced educators who bring strong subject knowledge and effective teaching methods into every class. Our faculty simplify complex concepts, provide individual attention, and guide students towards academic excellence.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
    badge: "Subject Specialists"
  },
  {
    step: "02",
    title: "Concept-Focused Learning",
    description: "We dismantle the habit of rote formula cramming. Every theorem, chemical reaction, and physical law is taught from first principles with intuitive visual proofs.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
    badge: "First Principles"
  },
  {
    step: "03",
    title: "Personalized Guidance & Pacing",
    description: "No two students learn at identical speeds. Our micro-cohorts (max 6) allow tutors to diagnose individual conceptual gaps and adapt weekly pacing accordingly.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="m19 8 2 2 4-4" />
      </svg>
    ),
    badge: "1:1 to 1:6 Batches"
  },
  {
    step: "04",
    title: "Interactive Online Sessions",
    description: "Live, two-way audio-video with digital stylus whiteboards, interactive PhET physics simulations, and collaborative real-time problem solving.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect width="18" height="12" x="3" y="4" rx="2" />
        <line x1="2" x2="22" y1="20" y2="20" />
      </svg>
    ),
    badge: "High Engagement"
  },
  {
    step: "05",
    title: "Dedicated Doubt-Clearing Support",
    description: "Students never have to wait for the next scheduled class to unblock difficult homework questions. Fast-response doubt resolution keeps momentum high.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" x2="12.01" y1="17" y2="17" />
      </svg>
    ),
    badge: "Never Stay Stuck"
  },
  {
    step: "06",
    title: "Monthly Parent-Teacher Meetings (PTM)",
    description: "Monthly scheduled PTMs to discuss each student's academic performance, learning progress, strengths, areas for improvement, and future learning plans. We ensure open communication between parents and teachers to support every student's academic growth.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    badge: "Regular PTM"
  }
];

export default function BenefitsSection() {
  return (
    <section id="why-us" className="py-20 bg-[#FAF9F5] border-t border-b border-slate-200/60 relative">
      <div className="container-custom">

        {/* Section Header */}
        <Reveal variant="fade-up" className="max-w-2xl mb-16">
          <span className="section-tag">Teaching Methodology</span>
          <h2 className="section-title">
            Why Choose Our Academic Mentorship?
          </h2>
          <p className="section-description">
            We focus on authentic conceptual understanding and disciplined study habits rather than unrealistic marketing claims. Here is how our daily pedagogy works:
          </p>
        </Reveal>

        {/* Asymmetrical Editorial Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((item, idx) => (
            <Reveal key={item.step} variant="fade-up" delay={idx * 70} className="h-full">
              <div
                className="bg-white rounded-2xl border border-slate-200/90 hover:border-[#F28C28]/40 p-8 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full group hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#EEF2F7] border border-[#172B4D]/10 text-[#172B4D] flex items-center justify-center group-hover:bg-[#172B4D] group-hover:text-[#F28C28] group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300">
                      {item.icon}
                    </div>
                    <span className="font-heading font-extrabold text-2xl text-slate-200 group-hover:text-[#F28C28]/45 transition-colors">
                      {item.step}
                    </span>
                  </div>

                  <div className="mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#B4570B] bg-[#FFF4E8] border border-[#F28C28]/25 px-2.5 py-0.5 rounded">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-[#172B4D] mb-3 group-hover:text-[#D97212] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-slate-400 group-hover:text-slate-700 transition-colors">
                  <svg className="w-4 h-4 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Curriculum aligned & diagnostic tested</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}

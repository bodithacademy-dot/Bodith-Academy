import React from 'react';
import { buildWhatsAppUrl, openWhatsAppChat } from '../utils/whatsapp';
import Reveal from './Reveal';

const SUBJECT_EXPERTS = [
  {
    id: "math",
    subject: "Mathematics",
    grades: "Grades 6–12",
    tagline: "Logic, concepts & problem-solving",
    description:
      "Experienced mathematics educators specializing in conceptual clarity, logical reasoning, problem-solving, and board examination preparation.",
    color: "navy",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 7h16M4 12h8m-8 5h16" />
        <circle cx="17" cy="17" r="3" />
        <path d="M19.5 14.5 17 17" />
      </svg>
    ),
    enquiryMsg: "Hello Bodith Academy! I would like to enquire about your Mathematics tuition program for Grades 6–12. Please share batch details and teacher information."
  },
  {
    id: "physics",
    subject: "Physics",
    grades: "Grades 9–12",
    tagline: "Scientific principles & numericals",
    description:
      "Qualified physics educators focused on building strong scientific fundamentals through conceptual explanations, numerical problem-solving, and practical applications.",
    color: "orange",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
    enquiryMsg: "Hello Bodith Academy! I would like to enquire about your Physics tuition program for Grades 9–12. Please share batch timings and program details."
  },
  {
    id: "science",
    subject: "Science",
    grades: "Grades 6–10",
    tagline: "Physics, Chemistry & Biology",
    description:
      "Dedicated science educators covering fundamental concepts in Physics, Chemistry, and Biology through interactive explanations and practical learning.",
    color: "emerald",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18" />
      </svg>
    ),
    enquiryMsg: "Hello Bodith Academy! I would like to enquire about your Science tuition program (Physics, Chemistry & Biology) for Grades 6–10. Please share details."
  },
  {
    id: "biology",
    subject: "Biology",
    grades: "Grades 11–12",
    tagline: "Botany & Zoology",
    description:
      "Specialized biology educators covering Botany and Zoology with detailed explanations, biological diagrams, scientific concepts, and examination-focused preparation.",
    color: "teal",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s-8-6-8-12a8 8 0 0 1 16 0c0 6-8 12-8 12z" />
        <path d="M12 10c0 0 2-3 5-3" />
        <path d="M12 14c0 0-2 2-5 2" />
        <line x1="12" y1="10" x2="12" y2="22" />
      </svg>
    ),
    enquiryMsg: "Hello Bodith Academy! I would like to enquire about your Biology (Botany & Zoology) tuition program for Grades 11–12. Please share batch details."
  }
];

// Color theme map per subject
const COLOR_THEME = {
  navy: {
    bg: "bg-[#EEF2F7]",
    border: "border-[#172B4D]/15",
    icon: "text-[#172B4D]",
    iconBg: "bg-[#EEF2F7] group-hover:bg-[#172B4D]",
    iconHover: "group-hover:text-[#F28C28]",
    badge: "bg-[#172B4D] text-white",
    pill: "bg-[#EEF2F7] text-[#172B4D] border-[#172B4D]/20",
    dot: "bg-[#172B4D]",
    btn: "hover:bg-[#172B4D] hover:border-[#172B4D]"
  },
  orange: {
    bg: "bg-[#FFF4E8]",
    border: "border-[#F28C28]/25",
    icon: "text-[#D97212]",
    iconBg: "bg-[#FFF4E8] group-hover:bg-[#F28C28]",
    iconHover: "group-hover:text-[#172B4D]",
    badge: "bg-[#F28C28] text-[#172B4D]",
    pill: "bg-[#FFF4E8] text-[#B4570B] border-[#F28C28]/35",
    dot: "bg-[#F28C28]",
    btn: "hover:bg-[#F28C28] hover:border-[#F28C28] hover:!text-[#172B4D]"
  },
  emerald: {
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    icon: "text-emerald-600",
    iconBg: "bg-emerald-100 group-hover:bg-emerald-600",
    iconHover: "group-hover:text-white",
    badge: "bg-emerald-600 text-white",
    pill: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
    btn: "hover:bg-emerald-600 hover:border-emerald-600"
  },
  teal: {
    bg: "bg-teal-50",
    border: "border-teal-100",
    icon: "text-teal-600",
    iconBg: "bg-teal-100 group-hover:bg-teal-600",
    iconHover: "group-hover:text-white",
    badge: "bg-teal-600 text-white",
    pill: "bg-teal-50 text-teal-700 border-teal-200",
    dot: "bg-teal-500",
    btn: "hover:bg-teal-600 hover:border-teal-600"
  }
};

export default function TeachersSection() {
  const handleEnquire = (expert) => {
    const url = buildWhatsAppUrl(expert.enquiryMsg);
    openWhatsAppChat(url);
  };

  return (
    <section id="teachers" className="py-20 bg-[#FAF9F5] border-b border-slate-200/60">
      <div className="container-custom">

        {/* Section Header */}
        <Reveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-tag">Our Faculty</span>
          <h2 className="section-title">Our Subject Experts</h2>
          <p className="section-description mx-auto">
            Experienced educators. Personalized learning. Stronger foundations. Our dedicated subject experts provide
            concept-based teaching and structured academic support to help every student achieve their learning goals.
          </p>
        </Reveal>

        {/* Subject Expert Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SUBJECT_EXPERTS.map((expert, idx) => {
            const theme = COLOR_THEME[expert.color];
            return (
              <Reveal key={expert.id} variant="fade-up" delay={idx * 80} className="h-full">
              <div
                className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#F28C28]/40 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full overflow-hidden"
              >
                {/* Card Top Accent Bar */}
                <div className={`h-1.5 w-full ${theme.dot} transition-all duration-300 group-hover:h-2`} />

                {/* Card Body */}
                <div className="p-7 flex flex-col flex-1">

                  {/* Icon + Available Badge Row */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 ${theme.iconBg} ${theme.icon} ${theme.iconHover}`}>
                      {expert.icon}
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1.5 ${theme.badge}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse inline-block" />
                      Available
                    </span>
                  </div>

                  {/* Subject Title */}
                  <div className="mb-1">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                      Expert Faculty
                    </p>
                    <h3 className="font-heading text-2xl font-extrabold text-[#172B4D] group-hover:text-[#11203B] transition-colors">
                      {expert.subject}
                    </h3>
                  </div>

                  {/* Tagline */}
                  <p className={`text-xs font-semibold mb-4 ${theme.icon}`}>
                    {expert.tagline}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-6">
                    {expert.description}
                  </p>

                  {/* Grades Pill */}
                  <div className={`inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full border text-xs font-bold mb-6 ${theme.pill}`}>
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                      <path d="M6 12v5c3 3 9 3 12 0v-5" />
                    </svg>
                    {expert.grades}
                  </div>

                  {/* Enquire CTA */}
                  <button
                    type="button"
                    onClick={() => handleEnquire(expert)}
                    className={`w-full py-2.5 rounded-xl border-2 border-[#172B4D] bg-transparent text-[#172B4D] text-xs font-bold tracking-wide transition-all duration-200 ${theme.btn} hover:text-white hover:border-transparent flex items-center justify-center gap-2`}
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.814 3.181 0 5.768-2.587 5.768-5.766 0-3.18-2.587-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.748 0-3.393-.453-4.834-1.251l-5.166 1.353 1.378-5.035c-.885-1.488-1.378-3.218-1.378-5.067 0-5.514 4.486-10 10-10s10 4.486 10 10z"/>
                    </svg>
                    Enquire on WhatsApp
                  </button>

                </div>
              </div>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom Trust Strip */}
        <Reveal variant="fade-up" delay={140} className="mt-12 py-6 px-8 rounded-2xl bg-white border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EEF2F7] text-[#172B4D] flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-6 8-12a8 8 0 0 0-16 0c0 6 8 12 8 12z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-[#172B4D]">Subject-Specialist Faculty</p>
              <p className="text-xs text-slate-500">Every subject taught by a dedicated expert with deep board knowledge</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Currently accepting enrollments for all subjects
          </div>
        </Reveal>

      </div>
    </section>
  );
}

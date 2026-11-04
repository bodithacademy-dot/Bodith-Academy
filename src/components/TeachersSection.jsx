import React from 'react';
import { TEACHERS_DATA } from '../data/teachers';
import { buildTeacherWhatsAppUrl, openWhatsAppChat } from '../utils/whatsapp';

export default function TeachersSection({ onEnquireWithTeacher }) {
  const handleWhatsAppTeacher = (teacher) => {
    const url = buildTeacherWhatsAppUrl(teacher);
    openWhatsAppChat(url);
  };

  return (
    <section id="teachers" className="py-20 bg-[#FAF9F5] border-b border-slate-200/60">
      <div className="container-custom">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="section-tag">Senior Academic Faculty</span>
            <h2 className="section-title">
              Meet Our Expert Teachers
            </h2>
            <p className="section-description">
              Experienced, passionate educators specialized in board preparation, high school science, and analytical mathematics.
            </p>
          </div>

          <div className="text-xs text-slate-500 bg-white border border-slate-200/80 px-3.5 py-2 rounded-xl self-start md:self-end">
            <span className="font-semibold text-slate-700">Notice:</span> Sample faculty profiles shown for demonstration
          </div>
        </div>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEACHERS_DATA.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1"
            >
              {/* Educator Photo */}
              <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                <img
                  src={teacher.photo}
                  alt={teacher.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-md text-[11px] font-bold text-white bg-slate-900/80 backdrop-blur-sm">
                  {teacher.grades}
                </div>

                {teacher.isPlaceholder && (
                  <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-amber-500/90 text-white backdrop-blur-sm">
                    Demo Profile
                  </div>
                )}
              </div>

              {/* Profile Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide mb-1 block">
                    {teacher.roleBadge}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-slate-900 mb-1">
                    {teacher.name}
                  </h3>

                  <div className="space-y-1 mb-4 text-xs text-slate-600">
                    <p className="font-semibold text-slate-800 flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-indigo-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                        <path d="M6 12v5c3 3 9 3 12 0v-5" />
                      </svg>
                      <span>{teacher.qualifications}</span>
                    </p>
                    <p className="text-slate-500 flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-emerald-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      <span>{teacher.experience}</span>
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-3">
                    {teacher.bio}
                  </p>

                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-[11px] text-slate-700 mb-5">
                    <span className="font-bold text-slate-900">Key Focus: </span>
                    {teacher.teachingFocus}
                  </div>
                </div>

                {/* Enquire CTA */}
                <div className="pt-3 border-t border-slate-100 flex gap-2">
                  <button
                    type="button"
                    onClick={() => onEnquireWithTeacher(teacher)}
                    className="flex-1 py-2 px-3 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold transition-all text-center"
                  >
                    Request Demo
                  </button>

                  <button
                    type="button"
                    onClick={() => handleWhatsAppTeacher(teacher)}
                    className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/70 transition-colors"
                    title="Enquire on WhatsApp"
                    aria-label={`Enquire about classes with ${teacher.name} on WhatsApp`}
                  >
                    <svg className="w-4 h-4 fill-emerald-600" viewBox="0 0 24 24">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.814 3.181 0 5.768-2.587 5.768-5.766 0-3.18-2.587-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.748 0-3.393-.453-4.834-1.251l-5.166 1.353 1.378-5.035c-.885-1.488-1.378-3.218-1.378-5.067 0-5.514 4.486-10 10-10s10 4.486 10 10z"/>
                    </svg>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

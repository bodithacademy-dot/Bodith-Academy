import React from 'react';
import { buildProgramWhatsAppUrl, openWhatsAppChat } from '../utils/whatsapp';

export default function ProgramCard({ program, onEnquire }) {
  const handleWhatsAppInquiry = () => {
    const url = buildProgramWhatsAppUrl(program);
    openWhatsAppChat(url);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-slate-200/80 hover:border-[#F28C28]/40 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
      
      {/* Compact Thumbnail with overlay tags */}
      <div className="relative h-36 overflow-hidden bg-slate-100">
        <img
          src={program.thumbnail}
          alt={program.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />

        {/* Grade Range Tag */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-end gap-2">
          <span className="px-2 py-0.5 rounded text-[10px] font-bold text-white bg-[#172B4D]/85 backdrop-blur-sm">
            {program.gradeRange}
          </span>
        </div>

        {/* Bottom Curricula Pill */}
        <div className="absolute bottom-2.5 left-2.5 flex flex-wrap gap-1">
          {program.curriculums.map((curr) => (
            <span
              key={curr}
              className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#172B4D]/90 border border-[#F28C28]/40 text-white backdrop-blur-sm"
            >
              {curr}
            </span>
          ))}
        </div>
      </div>

      {/* Compact Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Subject Tags */}
          <div className="flex flex-wrap items-center gap-1.5 mb-2">
            {program.subjects.map((sub) => (
              <span
                key={sub}
                className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700"
              >
                {sub}
              </span>
            ))}
          </div>

          {/* Program Title */}
          <h3 className="text-base sm:text-lg font-bold font-heading text-[#172B4D] mb-1.5 leading-snug group-hover:text-[#D97212] transition-colors">
            {program.title}
          </h3>

          {/* Description */}
          <p className="text-xs text-slate-600 mb-4 leading-relaxed">
            {program.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t border-slate-100 mt-auto">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onEnquire(program)}
              className="w-full py-2 px-3 rounded-xl bg-[#172B4D] hover:bg-[#F28C28] hover:text-[#172B4D] text-white text-xs font-bold transition-all text-center flex items-center justify-center gap-1"
            >
              <span>Book Demo</span>
            </button>

            <button
              type="button"
              onClick={handleWhatsAppInquiry}
              className="w-full py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/70 text-xs font-bold transition-colors text-center flex items-center justify-center gap-1"
              title="Enquire on WhatsApp"
            >
              <svg className="w-3.5 h-3.5 fill-emerald-600" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.814 3.181 0 5.768-2.587 5.768-5.766 0-3.18-2.587-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.748 0-3.393-.453-4.834-1.251l-5.166 1.353 1.378-5.035c-.885-1.488-1.378-3.218-1.378-5.067 0-5.514 4.486-10 10-10s10 4.486 10 10z"/>
              </svg>
              <span>Enquire</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

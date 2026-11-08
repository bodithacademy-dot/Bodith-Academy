import React from 'react';
import { BRAND_CONFIG, NAV_LINKS, BUSINESS_PHONE, BUSINESS_PHONE_RAW, BUSINESS_EMAIL, SOCIAL_LINKS } from '../config/constants';
import { buildWhatsAppUrl, openWhatsAppChat } from '../utils/whatsapp';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0F1D] text-slate-400 pt-16 pb-12 border-t border-slate-800">
      <div className="container-custom">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-slate-800/80">
          
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white shadow-md">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                  <path d="M6 6h10" />
                  <path d="M6 10h10" />
                </svg>
              </div>
              <span className="font-heading font-extrabold text-2xl text-white tracking-tight">
                {BRAND_CONFIG.BRAND_NAME}
              </span>
            </div>

            <p className="text-sm text-slate-400 mb-6 max-w-sm leading-relaxed">
              Premium online tutoring dedicated to Grades 6–12 across CBSE, ICSE, and Cambridge IGCSE curricula. Cultivating strong conceptual fundamentals, independent problem-solving skills, and academic confidence.
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => openWhatsAppChat(buildWhatsAppUrl())}
                className="btn-whatsapp !py-2 !px-4 text-xs font-bold"
              >
                Direct WhatsApp Contact
              </button>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="hover:text-indigo-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Curricula & Subjects */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">
              Curricula & Streams
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <span className="text-slate-300 font-semibold block">CBSE Board (Grades 6–12)</span>
                <span className="text-slate-500">NCERT Exemplar & Board Marking</span>
              </li>
              <li>
                <span className="text-slate-300 font-semibold block">ICSE / ISC Board</span>
                <span className="text-slate-500">Selina & Council Marking Syllabus</span>
              </li>
              <li>
                <span className="text-slate-300 font-semibold block">Cambridge IGCSE</span>
                <span className="text-slate-500">0580 Math & 0625 Physics</span>
              </li>
              <li>
                <span className="text-slate-300 font-semibold block">1-on-1 Fast-Track</span>
                <span className="text-slate-500">Custom Syllabus & Diagnostic Tests</span>
              </li>
            </ul>
          </div>

          {/* Col 5: Admissions & Hours */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">
              Admissions Desk
            </h4>
            <div className="space-y-3 text-xs">
              <p>
                <span className="text-slate-500 block">Phone Support:</span>
                <a href={`tel:${BUSINESS_PHONE_RAW}`} className="text-slate-200 font-semibold hover:text-indigo-400 transition-colors">{BUSINESS_PHONE}</a>
              </p>
              <p>
                <span className="text-slate-500 block">Email Inquiries:</span>
                <a href={`mailto:${BUSINESS_EMAIL}`} className="text-slate-200 font-semibold break-all hover:text-indigo-400 transition-colors">{BUSINESS_EMAIL}</a>
              </p>
              <p>
                <span className="text-slate-500 block">Class Timing Hours:</span>
                <span className="text-slate-300">Mon–Sat: 10:00 AM – 9:00 PM IST</span>
              </p>
              <div className="pt-2">
                <a
                  href="#book-demo"
                  onClick={(e) => handleNavClick(e, '#book-demo')}
                  className="text-xs font-bold text-indigo-400 hover:text-indigo-300 underline"
                >
                  Book 45-Min Free Demo Class →
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {currentYear} {BRAND_CONFIG.BRAND_NAME} Academic Tutoring. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">
              Privacy Policy (Placeholder)
            </span>
            <span>·</span>
            <span className="hover:text-slate-400 cursor-pointer">
              Terms of Service (Placeholder)
            </span>
            <span>·</span>
            <span className="text-slate-600">
              Frontend Lead Generation Prototype
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}

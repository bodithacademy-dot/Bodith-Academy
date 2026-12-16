import React from 'react';
import { BRAND_CONFIG, NAV_LINKS, BUSINESS_PHONE, BUSINESS_PHONE_RAW, BUSINESS_EMAIL, SOCIAL_LINKS } from '../config/constants';
import { buildWhatsAppUrl, openWhatsAppChat } from '../utils/whatsapp';
import brandLogo from '../Asserts/Artboard 1 copy-100.jpg.jpeg';
import Reveal from './Reveal';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#172B4D] text-slate-300 pt-16 pb-12 border-t border-[#244270]">
      <div className="container-custom">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-[#244270]">

          {/* Col 1 & 2: Brand Info */}
          <Reveal variant="fade-scale" className="lg:col-span-2">
            <div className="logo-sheen inline-block bg-white rounded-2xl px-5 py-3.5 shadow-lg mb-5 hover:scale-[1.02] transition-transform duration-300">
              <img
                src={brandLogo}
                alt={`${BRAND_CONFIG.BRAND_NAME} — ${BRAND_CONFIG.TAGLINE}`}
                className="h-20 sm:h-24 w-auto object-contain"
              />
            </div>

            <p className="text-sm text-slate-300 mb-6 max-w-sm leading-relaxed">
              Premium online tutoring dedicated to Grades 6–12 across CBSE, ICSE, and Cambridge IGCSE curriculum boards. Cultivating strong conceptual fundamentals, independent problem-solving skills, and academic confidence.
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => openWhatsAppChat(buildWhatsAppUrl())}
                className="btn-whatsapp !py-3.5 !px-6 text-sm font-bold rounded-xl shadow-lg shadow-[#25D366]/25 inline-flex items-center gap-2.5 group"
                aria-label="Chat with Bodith Academy on WhatsApp"
              >
                <svg className="w-5 h-5 fill-current shrink-0 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.814 3.181 0 5.768-2.587 5.768-5.766 0-3.18-2.587-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.748 0-3.393-.453-4.834-1.251l-5.166 1.353 1.378-5.035c-.885-1.488-1.378-3.218-1.378-5.067 0-5.514 4.486-10 10-10s10 4.486 10 10z"/>
                </svg>
                <span>Chat on WhatsApp</span>
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </div>
          </Reveal>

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
                    className="hover:text-[#F28C28] transition-colors"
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
                <span className="text-slate-400 block">Phone Support:</span>
                <a href={`tel:${BUSINESS_PHONE_RAW}`} className="text-white font-semibold hover:text-[#F28C28] transition-colors">{BUSINESS_PHONE}</a>
              </p>
              <p>
                <span className="text-slate-400 block">Email Inquiries:</span>
                <a href={`mailto:${BUSINESS_EMAIL}`} className="text-white font-semibold break-all hover:text-[#F28C28] transition-colors">{BUSINESS_EMAIL}</a>
              </p>
              <div className="pt-2">
                <a
                  href="#book-demo"
                  onClick={(e) => handleNavClick(e, '#book-demo')}
                  className="text-xs font-bold text-[#F28C28] hover:text-[#FBB374] underline"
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
            © {currentYear} {BRAND_CONFIG.BRAND_NAME} — {BRAND_CONFIG.TAGLINE}. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}

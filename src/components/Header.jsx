import React, { useState, useEffect } from 'react';
import { BRAND_CONFIG, NAV_LINKS, WHATSAPP_NUMBER } from '../config/constants';
import { buildWhatsAppUrl, openWhatsAppChat } from '../utils/whatsapp';
import brandLogo from '../Asserts/Bodith logo 1.jpeg';
import TransparentLogo from './TransparentLogo';

export default function Header({ onOpenDemoModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Monitor scroll for sticky header effect and active link highlight
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check active section
      const sections = ['hero', 'programs', 'subjects', 'teachers', 'about', 'faqs', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppQuickChat = () => {
    const url = buildWhatsAppUrl();
    openWhatsAppChat(url);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF9F5]/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-2.5'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between gap-4 xl:gap-8">
            {/* Brand Logo */}
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[#F28C28] rounded-lg shrink-0"
              aria-label={`${BRAND_CONFIG.BRAND_NAME} — ${BRAND_CONFIG.TAGLINE}`}
            >
              <TransparentLogo
                src={brandLogo}
                alt={`${BRAND_CONFIG.BRAND_NAME} logo`}
                className="h-10 w-10 sm:h-11 sm:w-11 object-contain transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:drop-shadow-[0_4px_10px_rgba(242,140,40,0.35)] shrink-0"
              />
              <div className="flex flex-col whitespace-nowrap">
                <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight text-[#172B4D] group-hover:text-[#D97212] transition-colors">
                  {BRAND_CONFIG.BRAND_NAME}
                </span>
                <span className="text-[10px] font-serif italic text-[#D97212] -mt-1">
                  {BRAND_CONFIG.TAGLINE}
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-2 xl:gap-5">
              {NAV_LINKS.map((link) => {
                const target = link.href.replace('#', '');
                const isActive = activeSection === target;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all group/nav ${
                      isActive
                        ? 'text-[#172B4D] font-bold bg-[#FFF4E8]'
                        : 'text-slate-600 hover:text-[#172B4D] hover:bg-[#EEF2F7]/70'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      className={`absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 rounded-full bg-[#F28C28] transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleWhatsAppQuickChat}
                className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/70 rounded-lg transition-colors whitespace-nowrap shrink-0"
                title="Quick WhatsApp Enquiry"
              >
                <svg className="w-4 h-4 fill-emerald-600 shrink-0" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.814 3.181 0 5.768-2.587 5.768-5.766 0-3.18-2.587-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.748 0-3.393-.453-4.834-1.251l-5.166 1.353 1.378-5.035c-.885-1.488-1.378-3.218-1.378-5.067 0-5.514 4.486-10 10-10s10 4.486 10 10z"/>
                </svg>
                <span>WhatsApp</span>
              </button>

              <a
                href="#book-demo"
                onClick={(e) => handleNavClick(e, '#book-demo')}
                className="btn-accent text-sm !py-2.5 !px-5 whitespace-nowrap shrink-0"
              >
                Book Free Demo
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href="#book-demo"
                onClick={(e) => handleNavClick(e, '#book-demo')}
                className="btn-accent text-xs !py-2 !px-3 sm:hidden whitespace-nowrap shrink-0"
              >
                Demo Class
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-lg text-[#172B4D] hover:bg-[#EEF2F7] focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
                aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="6" x2="20" y2="6" />
                    <line x1="4" y1="18" x2="20" y2="18" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200/80 bg-[#FAF9F5] shadow-xl px-4 py-6 animate-fadeIn">
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-4 py-3 rounded-lg text-base font-medium text-[#172B4D] hover:text-[#D97212] hover:bg-[#FFF4E8] transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </a>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col gap-3">
              <a
                href="#book-demo"
                onClick={(e) => handleNavClick(e, '#book-demo')}
                className="btn-accent w-full text-center py-3"
              >
                <span>Book a Free Demo Class</span>
              </a>
              <button
                type="button"
                onClick={handleWhatsAppQuickChat}
                className="btn-whatsapp w-full text-center py-3"
              >
                <span>Chat with Counselor on WhatsApp</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

import React, { useState } from 'react';
import { FAQS_DATA } from '../data/faqs';
import { buildWhatsAppUrl, openWhatsAppChat } from '../utils/whatsapp';
import Reveal from './Reveal';

export default function FAQSection() {
  const [openId, setOpenId] = useState('faq-1');

  const toggleFAQ = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faqs" className="py-20 bg-white border-b border-slate-200/60">
      <div className="container-custom">
        
        {/* Section Header */}
        <Reveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-tag">Got Questions?</span>
          <h2 className="section-title">
            Frequently Asked Questions
          </h2>
          <p className="section-description mx-auto">
            Everything parents and students need to know about our batch sizes, teaching methodology, syllabus coverage, and demo class booking.
          </p>
        </Reveal>

        {/* Accordion List */}
        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS_DATA.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <Reveal key={faq.id} variant="fade-up" delay={idx * 40}>
              <div
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#F28C28]/45 bg-[#FFF9F2] shadow-sm'
                    : 'border-slate-200 bg-[#FAF9F5] hover:border-[#172B4D]/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-[#F28C28] rounded-2xl"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                >
                  <span className="font-heading font-bold text-base sm:text-lg text-[#172B4D]">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'bg-[#172B4D] text-[#F28C28] rotate-180'
                        : 'bg-white text-[#172B4D] border border-slate-200'
                    }`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </div>
                </button>

                <div
                  id={`faq-answer-${faq.id}`}
                  data-open={isOpen}
                  className="faq-grid-panel"
                  aria-hidden={!isOpen}
                >
                  <div className="faq-grid-inner">
                    <div className="px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-[#F28C28]/20 pt-4">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
              </Reveal>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="text-center mt-12 text-sm text-slate-600">
          <span>Have a specific query not covered here? </span>
          <a href="#book-demo" className="text-[#D97212] hover:text-[#172B4D] font-bold hover:underline">
            Request a Free Demo Session
          </a>
          <span> or </span>
          <button
            type="button"
            onClick={() => openWhatsAppChat(buildWhatsAppUrl())}
            className="text-[#D97212] hover:text-[#172B4D] font-bold hover:underline cursor-pointer"
          >
            Chat with our Academic Team on WhatsApp
          </button>
        </div>

      </div>
    </section>
  );
}

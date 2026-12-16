import React, { useState } from 'react';
import { BUSINESS_PHONE, BUSINESS_PHONE_RAW, BUSINESS_EMAIL, BUSINESS_LOCATION, BRAND_CONFIG } from '../config/constants';
import { buildWhatsAppUrl, openWhatsAppChat, sanitizeMessageText } from '../utils/whatsapp';
import Reveal from './Reveal';

export default function ContactSection() {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Academic Query',
    message: ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const errs = {};
    const trimmedName = contactForm.name.trim();
    if (!trimmedName) {
      errs.name = 'Please provide your name.';
    } else if (trimmedName.length > 80) {
      errs.name = 'Name must be 80 characters or fewer.';
    }

    const trimmedEmail = contactForm.email.trim();
    if (!trimmedEmail) {
      errs.email = 'Please provide your email address.';
    } else if (trimmedEmail.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errs.email = 'Invalid email address.';
    }

    if (contactForm.phone.trim()) {
      const digits = contactForm.phone.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) {
        errs.phone = 'Enter a valid phone number (7–15 digits).';
      }
    }

    const trimmedMsg = contactForm.message.trim();
    if (!trimmedMsg) {
      errs.message = 'Please provide your message.';
    } else if (trimmedMsg.length > 1000) {
      errs.message = 'Message must be 1000 characters or fewer.';
    }

    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSuccess(true);
  };

  const handleSendViaWhatsApp = () => {
    if (!validate()) return;
    const safeName = sanitizeMessageText(contactForm.name, 80);
    const safeEmail = sanitizeMessageText(contactForm.email, 120);
    const safePhone = sanitizeMessageText(contactForm.phone, 20) || 'N/A';
    const safeSubject = sanitizeMessageText(contactForm.subject, 80);
    const safeMessage = sanitizeMessageText(contactForm.message, 1000);

    const msg = `*Query from ${safeName || 'Website Visitor'}*\nEmail: ${safeEmail}\nPhone: ${safePhone}\nSubject: ${safeSubject}\nMessage: ${safeMessage}`;
    const url = buildWhatsAppUrl(msg);
    openWhatsAppChat(url);
  };

  return (
    <section id="contact" className="py-20 bg-white border-b border-slate-200/60">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left Column: Direct Contact Details & Brand Info (Col 5) */}
          <Reveal variant="fade-up" className="lg:col-span-5 flex flex-col">
            <span className="section-tag">Direct Admissions Office</span>
            <h2 className="section-title">
              Get in Touch with Our Academic Counselors
            </h2>
            <p className="section-description mb-8">
              Whether you need syllabus clarification, fee structure details, or custom batch timings, our academic counselors are ready to help.
            </p>

            {/* Contact Details Cards */}
            <div className="space-y-4 mb-8">
              
              {/* Phone Card */}
              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-slate-200/80 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EEF2F7] text-[#172B4D] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Phone
                  </span>
                  <a
                    href={`tel:${BUSINESS_PHONE_RAW}`}
                    className="font-heading font-bold text-[#172B4D] text-sm hover:text-[#D97212] transition-colors block"
                  >
                    {BUSINESS_PHONE}
                  </a>
                  <p className="text-[11px] text-slate-500">
                    Mon–Sat: 9:00 AM – 8:00 PM IST
                  </p>
                </div>
              </div>

              {/* Email Card */}
              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-slate-200/80 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FFF4E8] text-[#D97212] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Admissions Email
                  </span>
                  <a
                    href={`mailto:${BUSINESS_EMAIL}`}
                    className="font-heading font-bold text-[#172B4D] text-sm break-all hover:text-[#D97212] transition-colors block"
                  >
                    {BUSINESS_EMAIL}
                  </a>
                  <p className="text-[11px] text-slate-500">
                    Response typically within 2 hours
                  </p>
                </div>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-slate-200/80 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Academic Hub Location
                  </span>
                  <p className="font-heading font-bold text-slate-900 text-sm">
                    {BUSINESS_LOCATION}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Serving students across India & overseas NRI curricula
                  </p>
                </div>
              </div>

            </div>

            {/* Quick WhatsApp Action Banner */}
            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6 fill-emerald-600 shrink-0" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.814 3.181 0 5.768-2.587 5.768-5.766 0-3.18-2.587-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.748 0-3.393-.453-4.834-1.251l-5.166 1.353 1.378-5.035c-.885-1.488-1.378-3.218-1.378-5.067 0-5.514 4.486-10 10-10s10 4.486 10 10z"/>
                </svg>
                <div>
                  <p className="text-xs font-bold text-slate-900">Prefer instant messaging?</p>
                  <p className="text-[11px] text-slate-600">Chat directly with a counselor on WhatsApp</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openWhatsAppChat(buildWhatsAppUrl())}
                className="btn-whatsapp !py-2 !px-3.5 text-xs font-bold whitespace-nowrap"
              >
                Chat Now
              </button>
            </div>

          </Reveal>

          {/* Right Column: General Enquiry Form (Col 7) */}
          <Reveal variant="fade-up" delay={120} className="lg:col-span-7 bg-[#FAF9F5] rounded-3xl border border-slate-200/90 p-8 sm:p-10 shadow-sm">
            <h3 className="font-heading text-2xl font-bold text-slate-900 mb-2">
              Send an Academic Query
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Have questions about customized study plans or schedule availability? Fill out this quick inquiry form.
            </p>

            {!isSuccess ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Your Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={contactForm.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Verma"
                      maxLength="80"
                      className="w-full bg-white text-slate-900 text-sm px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25 focus:border-[#172B4D]"
                    />
                    {formErrors.name && (
                      <p className="mt-1 text-xs text-rose-500">{formErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={contactForm.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      maxLength="120"
                      className="w-full bg-white text-slate-900 text-sm px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25 focus:border-[#172B4D]"
                    />
                    {formErrors.email && (
                      <p className="mt-1 text-xs text-rose-500">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Phone Number <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      value={contactForm.phone}
                      onChange={handleChange}
                      placeholder="Mobile number"
                      maxLength="15"
                      className="w-full bg-white text-slate-900 text-sm px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25 focus:border-[#172B4D]"
                    />
                    {formErrors.phone && (
                      <p className="mt-1 text-xs text-rose-500">{formErrors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Subject
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={contactForm.subject}
                      onChange={handleChange}
                      className="w-full bg-white text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25 focus:border-[#172B4D]"
                    >
                      <option value="General Academic Query">General Academic Query</option>
                      <option value="Grade 6–8 Foundation">Grade 6–8 Foundation</option>
                      <option value="Grade 9–10 Board Prep">Grade 9–10 Board Prep</option>
                      <option value="Grade 11–12 Senior Stream">Grade 11–12 Senior Stream</option>
                      <option value="Cambridge IGCSE Syllabus">Cambridge IGCSE Syllabus</option>
                      <option value="Custom 1-on-1 Tuition">Custom 1-on-1 Tuition</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Your Message / Academic Needs <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    value={contactForm.message}
                    onChange={handleChange}
                    maxLength="1000"
                    placeholder="Tell us about your student's school, board, target subject, or specific learning challenges..."
                    className="w-full bg-white text-slate-900 text-sm px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25 focus:border-[#172B4D]"
                  />
                  {formErrors.message && (
                    <p className="mt-1 text-xs text-rose-500">{formErrors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    className="btn-primary w-full sm:w-auto !py-3 !px-6 text-xs font-bold"
                  >
                    Submit Query
                  </button>

                  <button
                    type="button"
                    onClick={handleSendViaWhatsApp}
                    className="btn-whatsapp w-full sm:w-auto !py-3 !px-5 text-xs font-bold"
                  >
                    Send Query via WhatsApp
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-8 text-center bg-white rounded-2xl border border-emerald-200">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h4 className="font-heading font-bold text-lg text-slate-900 mb-1">
                  Query Form Prepared
                </h4>
                <p className="text-xs text-slate-600 mb-5">
                  Thank you, <strong>{contactForm.name}</strong>. Because this is a frontend lead generation prototype, click below to open your query in WhatsApp directly.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleSendViaWhatsApp}
                    className="btn-whatsapp !py-2.5 !px-5 text-xs"
                  >
                    Open in WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSuccess(false);
                      setContactForm({ name: '', email: '', phone: '', subject: 'General Academic Query', message: '' });
                    }}
                    className="text-xs text-slate-500 underline"
                  >
                    Reset Form
                  </button>
                </div>
              </div>
            )}

          </Reveal>

        </div>
      </div>
    </section>
  );
}

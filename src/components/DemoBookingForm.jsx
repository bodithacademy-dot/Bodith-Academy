import React, { useState, useMemo } from 'react';
import { GRADES, CURRICULA, BRAND_CONFIG } from '../config/constants';
import { buildDemoWhatsAppUrl, openWhatsAppChat } from '../utils/whatsapp';
import simpleLogo from '../Asserts/Bodith logo 1.jpeg';
import Reveal from './Reveal';

export default function DemoBookingForm({ prefilledProgram }) {
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    mobile: '',
    email: '',
    grade: prefilledProgram?.grades?.[0] || '10',
    curriculum: prefilledProgram?.curriculums?.[0] || 'Central Board (CBSE)',
    subject: prefilledProgram?.subjects?.[0] || 'Mathematics',
    preferredDate: '',
    preferredTime: 'Evening (5:00 PM – 7:00 PM)',
    consent: true
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  // Update form if prefilledProgram arrives
  React.useEffect(() => {
    if (prefilledProgram) {
      setFormData((prev) => ({
        ...prev,
        grade: prefilledProgram.grades?.[0] || prev.grade,
        curriculum: prefilledProgram.curriculums?.[0] || prev.curriculum,
        subject: prefilledProgram.subjects?.[0] || prev.subject
      }));
    }
  }, [prefilledProgram]);

  // Dependent subject list based on selected grade
  const availableSubjects = useMemo(() => {
    const numGrade = parseInt(formData.grade, 10);
    if (numGrade >= 11) {
      return ['Mathematics', 'Physics', 'Biology (Botany & Zoology)'];
    } else if (numGrade >= 9) {
      return ['Mathematics', 'Physics', 'Biology', 'Economics'];
    } else {
      return ['Mathematics', 'Science'];
    }
  }, [formData.grade]);

  // Client-side Validation Logic
  const validate = () => {
    const errs = {};

    const trimmedStudent = formData.studentName.trim();
    if (!trimmedStudent) {
      errs.studentName = 'Student name is required.';
    } else if (trimmedStudent.length < 2) {
      errs.studentName = 'Please enter a valid name (min 2 characters).';
    } else if (trimmedStudent.length > 80) {
      errs.studentName = 'Name must be 80 characters or fewer.';
    }

    const trimmedParent = formData.parentName.trim();
    if (!trimmedParent) {
      errs.parentName = 'Parent/Guardian name is required.';
    } else if (trimmedParent.length > 80) {
      errs.parentName = 'Parent name must be 80 characters or fewer.';
    }

    // Indian 10-digit mobile number validation (starts with 6,7,8,9)
    const cleanMobile = formData.mobile.replace(/\D/g, '');
    if (!formData.mobile.trim()) {
      errs.mobile = 'Mobile number is required for class confirmation.';
    } else if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      errs.mobile = 'Enter a valid 10-digit Indian mobile number (e.g. 9876543210).';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const trimmedEmail = formData.email.trim();
    if (!trimmedEmail) {
      errs.email = 'Email address is required for sending class links.';
    } else if (trimmedEmail.length > 120 || !emailRegex.test(trimmedEmail)) {
      errs.email = 'Please enter a valid email address.';
    }

    if (!GRADES.some((g) => g.value === formData.grade)) {
      errs.grade = 'Please select a valid student grade.';
    }

    if (!CURRICULA.some((c) => c.id === formData.curriculum)) {
      errs.curriculum = 'Please select a valid school curriculum / board.';
    }

    if (!availableSubjects.includes(formData.subject)) {
      errs.subject = 'Please select a valid target subject.';
    }

    if (formData.preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(formData.preferredDate)) {
      errs.preferredDate = 'Please select a valid date.';
    }

    if (!formData.consent) {
      errs.consent = 'Your consent is required to contact you regarding the demo.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let nextValue = type === 'checkbox' ? checked : value;
    if (name === 'mobile') {
      nextValue = value.replace(/\D/g, '').slice(0, 10);
    }
    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: nextValue
      };
      if (name === 'grade') {
        const g = parseInt(nextValue, 10);
        const allowed =
          g >= 11
            ? ['Mathematics', 'Physics', 'Biology (Botany & Zoology)']
            : g >= 9
            ? ['Mathematics', 'Physics', 'Biology', 'Economics']
            : ['Mathematics', 'Science'];
        if (!allowed.includes(prev.subject)) {
          updated.subject = allowed[0];
        }
      }
      return updated;
    });

    // Clear specific error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate responsive client-side verification
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setSubmittedData({ ...formData });
    }, 600);
  };

  const handleLaunchWhatsApp = () => {
    if (!submittedData) return;
    const url = buildDemoWhatsAppUrl(submittedData);
    openWhatsAppChat(url);
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setSubmittedData(null);
    setFormData({
      studentName: '',
      parentName: '',
      mobile: '',
      email: '',
      grade: '10',
      curriculum: 'Central Board (CBSE)',
      subject: 'Mathematics',
      preferredDate: '',
      preferredTime: 'Evening (5:00 PM – 7:00 PM)',
      consent: true
    });
  };

  // Get today's date in YYYY-MM-DD format for datepicker min attribute
  const todayString = new Date().toISOString().split('T')[0];

  return (
    <section id="book-demo" className="py-24 bg-[#FAF9F5] relative overflow-hidden">
      <div className="section-hairline absolute top-0 left-0 right-0" aria-hidden="true" />
      <div className="section-hairline absolute bottom-0 left-0 right-0" aria-hidden="true" />

      {/* Decorative Background Gradient Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-[#172B4D]/10 via-[#F28C28]/15 to-amber-100/25 blur-3xl rounded-full -z-10 pointer-events-none" />

      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          
          {/* Header Info */}
          <Reveal variant="fade-up" className="text-center mb-12">
            <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200/90 shadow-sm p-2 mx-auto mb-4 flex items-center justify-center hover:scale-105 transition-transform duration-300">
              <img
                src={simpleLogo}
                alt={BRAND_CONFIG.BRAND_NAME}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
            <span className="editorial-badge bg-[#FFF4E8] text-[#172B4D] border border-[#F28C28]/40 mb-3">
              <span className="text-[#F28C28]">★</span> 100% Free Trial Lesson
            </span>
            <h2 className="section-title">
              Book Your Complimentary 45-Minute Demo
            </h2>
            <p className="section-description mx-auto">
              Experience our live digital whiteboard, meet a senior subject tutor, and receive a free baseline diagnostic assessment. No payment details required.
            </p>
          </Reveal>

          {/* Form Card */}
          <Reveal variant="fade-up" delay={100} className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl p-6 sm:p-10 md:p-12 relative">
            
            {/* Prefilled Banner Notification if passed */}
            {prefilledProgram && !isSubmitted && (
              <div className="mb-8 p-4 rounded-xl bg-[#EEF2F7] border border-[#172B4D]/15 flex items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-2 text-[#172B4D]">
                  <svg className="w-4 h-4 text-[#F28C28] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 2v20" />
                    <path d="m17 5-5-3-5 3" />
                  </svg>
                  <span>
                    Selected Program: <strong>{prefilledProgram.title}</strong> ({prefilledProgram.gradeRange})
                  </span>
                </div>
                <span className="text-[#D97212] font-semibold uppercase text-[10px] tracking-wider">
                  Prefilled
                </span>
              </div>
            )}

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                
                {/* Row 1: Student Name & Parent Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="studentName" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Student Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="studentName"
                      name="studentName"
                      value={formData.studentName}
                      onChange={handleChange}
                      placeholder="e.g. Aryan Sharma"
                      maxLength="80"
                      className={`w-full bg-slate-50/70 focus:bg-white text-slate-900 text-sm px-4 py-3 rounded-xl border transition-all ${
                        errors.studentName
                          ? 'border-rose-400 focus:ring-2 focus:ring-rose-200'
                          : 'border-slate-200 focus:border-[#172B4D] focus:ring-2 focus:ring-[#F28C28]/25'
                      }`}
                      required
                    />
                    {errors.studentName && (
                      <p className="mt-1 text-xs text-rose-500 font-medium">{errors.studentName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="parentName" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Parent / Guardian Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="parentName"
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleChange}
                      placeholder="e.g. Meera Sharma"
                      maxLength="80"
                      className={`w-full bg-slate-50/70 focus:bg-white text-slate-900 text-sm px-4 py-3 rounded-xl border transition-all ${
                        errors.parentName
                          ? 'border-rose-400 focus:ring-2 focus:ring-rose-200'
                          : 'border-slate-200 focus:border-[#172B4D] focus:ring-2 focus:ring-[#F28C28]/25'
                      }`}
                      required
                    />
                    {errors.parentName && (
                      <p className="mt-1 text-xs text-rose-500 font-medium">{errors.parentName}</p>
                    )}
                  </div>
                </div>

                {/* Row 2: Mobile Number & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="mobile" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Parent Contact Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 pointer-events-none">
                        +91
                      </div>
                      <input
                        type="tel"
                        id="mobile"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder="98765 43210"
                        maxLength="10"
                        className={`w-full bg-slate-50/70 focus:bg-white text-slate-900 text-sm pl-12 pr-4 py-3 rounded-xl border transition-all ${
                          errors.mobile
                            ? 'border-rose-400 focus:ring-2 focus:ring-rose-200'
                            : 'border-slate-200 focus:border-[#172B4D] focus:ring-2 focus:ring-[#F28C28]/25'
                        }`}
                        required
                      />
                    </div>
                    {errors.mobile ? (
                      <p className="mt-1 text-xs text-rose-500 font-medium">{errors.mobile}</p>
                    ) : (
                      <p className="mt-1 text-[11px] text-slate-400">10-digit number for SMS / WhatsApp demo links</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="parent.name@example.com"
                      maxLength="120"
                      className={`w-full bg-slate-50/70 focus:bg-white text-slate-900 text-sm px-4 py-3 rounded-xl border transition-all ${
                        errors.email
                          ? 'border-rose-400 focus:ring-2 focus:ring-rose-200'
                          : 'border-slate-200 focus:border-[#172B4D] focus:ring-2 focus:ring-[#F28C28]/25'
                      }`}
                      required
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-500 font-medium">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Row 3: Grade, Curriculum & Dependent Subject */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="grade" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Student Grade <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="grade"
                      name="grade"
                      value={formData.grade}
                      onChange={handleChange}
                      className="w-full bg-slate-50/70 focus:bg-white text-slate-900 text-sm px-3.5 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25 focus:border-[#172B4D] cursor-pointer"
                    >
                      {GRADES.map((g) => (
                        <option key={g.value} value={g.value}>
                          Grade {g.value}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="curriculum" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Curriculum / Board <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="curriculum"
                      name="curriculum"
                      value={formData.curriculum}
                      onChange={handleChange}
                      className="w-full bg-slate-50/70 focus:bg-white text-slate-900 text-sm px-3.5 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25 focus:border-[#172B4D] cursor-pointer"
                    >
                      {CURRICULA.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Target Subject <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-slate-50/70 focus:bg-white text-slate-900 text-sm px-3.5 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25 focus:border-[#172B4D] cursor-pointer"
                    >
                      {availableSubjects.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 4: Preferred Date (optional) & Preferred Time (optional) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                  <div>
                    <label htmlFor="preferredDate" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Preferred Date <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="date"
                      id="preferredDate"
                      name="preferredDate"
                      min={todayString}
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full bg-slate-50/70 focus:bg-white text-slate-900 text-sm px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25 focus:border-[#172B4D] cursor-pointer"
                    />
                  </div>

                  <div>
                    <label htmlFor="preferredTime" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Preferred Time Slot <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <select
                      id="preferredTime"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      className="w-full bg-slate-50/70 focus:bg-white text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25 focus:border-[#172B4D] cursor-pointer"
                    >
                      <option value="Morning (10:00 AM – 12:00 PM)">Morning (10:00 AM – 12:00 PM)</option>
                      <option value="Afternoon (2:00 PM – 4:00 PM)">Afternoon (2:00 PM – 4:00 PM)</option>
                      <option value="Evening (5:00 PM – 7:00 PM)">Evening (5:00 PM – 7:00 PM)</option>
                      <option value="Late Evening (7:00 PM – 9:00 PM)">Late Evening (7:00 PM – 9:00 PM)</option>
                      <option value="Weekend Slot">Weekend Slot (Sat/Sun)</option>
                    </select>
                  </div>
                </div>

                {/* Consent Checkbox */}
                <div className="pt-2">
                  <label className="flex items-start gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 text-[#172B4D] accent-[#172B4D] rounded border-slate-300 focus:ring-[#F28C28] cursor-pointer"
                    />
                    <span className="text-xs text-slate-600 leading-normal">
                      I agree to receive the demo link and syllabus details via WhatsApp or Email. We respect your privacy and never spam or share numbers with 3rd parties.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1 text-xs text-rose-500 font-medium">{errors.consent}</p>
                  )}
                </div>

                {/* Submit CTA */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-accent w-full !py-4 text-base font-bold flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="w-5 h-5 animate-spin text-[#172B4D]" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        <span>Preparing Your Demo Booking...</span>
                      </>
                    ) : (
                      <>
                        <span>Request My Free Demo Class</span>
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </>
                    )}
                  </button>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <svg className="w-4 h-4 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      No credit card required
                    </span>
                    <span className="flex items-center gap-1.5">
                      <svg className="w-4 h-4 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      45 minutes live lesson
                    </span>
                    <span className="flex items-center gap-1.5">
                      <svg className="w-4 h-4 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      Free diagnostic assessment
                    </span>
                  </div>
                </div>

              </form>
            ) : (
              /* Success & Pre-filled WhatsApp Conversion State */
              <div className="py-6 text-center animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-5 shadow-inner">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>

                <span className="editorial-badge bg-emerald-100 text-emerald-800 border border-emerald-200 mb-2">
                  Client-Side Verification Complete
                </span>
                <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900 mb-3">
                  Demo Class Request Generated!
                </h3>
                <p className="text-sm text-slate-600 max-w-lg mx-auto mb-8 leading-relaxed">
                  Thank you, <strong>{submittedData.parentName}</strong>! We have prepared the enrollment details for <strong>{submittedData.studentName}</strong> (Grade {submittedData.grade}, {submittedData.curriculum} — {submittedData.subject}).
                </p>

                {/* Summary Card */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left max-w-lg mx-auto mb-8 text-xs text-slate-700 space-y-2">
                  <div className="flex justify-between border-b border-slate-200 pb-2 font-bold text-[#172B4D]">
                    <span>Summary of Submitted Details:</span>
                    <span className="text-[#D97212]">Grade {submittedData.grade}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Student Name:</span>
                    <span className="font-semibold">{submittedData.studentName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Parent Mobile:</span>
                    <span className="font-semibold">+91 {submittedData.mobile}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Curriculum & Subject:</span>
                    <span className="font-semibold">{submittedData.curriculum} · {submittedData.subject}</span>
                  </div>
                  {submittedData.preferredDate && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Preferred Date & Slot:</span>
                      <span className="font-semibold">{submittedData.preferredDate} ({submittedData.preferredTime})</span>
                    </div>
                  )}
                </div>

                {/* Important Frontend Note per instructions */}
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs max-w-lg mx-auto mb-8 text-left">
                  <p className="font-bold mb-0.5">ℹ️ Frontend Demonstration Notice:</p>
                  <p>
                    Because this project is a frontend-only marketing site without a backend server, click the button below to open <strong>WhatsApp</strong> with your details prefilled and confirm your demo slot directly with the academic team.
                  </p>
                </div>

                {/* WhatsApp Action Button */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={handleLaunchWhatsApp}
                    className="btn-whatsapp !py-3.5 !px-8 text-sm font-bold flex items-center gap-2 shadow-lg"
                  >
                    <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.814 3.181 0 5.768-2.587 5.768-5.766 0-3.18-2.587-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.748 0-3.393-.453-4.834-1.251l-5.166 1.353 1.378-5.035c-.885-1.488-1.378-3.218-1.378-5.067 0-5.514 4.486-10 10-10s10 4.486 10 10z"/>
                    </svg>
                    <span>Send Enquiry on WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="btn-secondary !py-3.5 !px-6 text-xs text-slate-600"
                  >
                    Submit Another Booking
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

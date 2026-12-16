import React from 'react';
import { TESTIMONIALS_DATA } from '../data/testimonials';
import Reveal from './Reveal';

function TestimonialCard({ item }) {
  return (
    <div className="w-[310px] sm:w-[370px] lg:w-[410px] shrink-0 mr-6 bg-white rounded-2xl border border-slate-200/90 hover:border-[#F28C28]/45 p-7 sm:p-8 shadow-sm hover:shadow-lg flex flex-col justify-between transition-all duration-300">
      <div>
        {/* Rating Stars & Tag */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            {[...Array(item.rating)].map((_, i) => (
              <svg key={i} className="w-4 h-4 fill-amber-400 text-amber-400" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-[11px] font-bold text-[#172B4D] bg-[#FFF4E8] border border-[#F28C28]/25 px-2.5 py-0.5 rounded-full">
            {item.tag}
          </span>
        </div>

        {/* Highlight Quote */}
        <h4 className="font-heading text-lg font-bold text-[#172B4D] mb-3">
          "{item.highlight}"
        </h4>

        {/* Full Feedback (Noto Serif supporting font) */}
        <p className="text-sm font-serif text-slate-600 leading-relaxed mb-6 italic">
          "{item.quote}"
        </p>
      </div>

      {/* Author Info */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={item.avatar}
            alt={item.author}
            className="w-11 h-11 rounded-full object-cover border border-slate-200"
            loading="lazy"
          />
          <div>
            <p className="font-heading font-bold text-sm text-[#172B4D]">
              {item.author}
            </p>
            <p className="text-xs text-slate-500">
              {item.studentRelation}
            </p>
          </div>
        </div>

        {item.isPlaceholder && (
          <span className="text-[10px] text-slate-400 italic">
            Sample review
          </span>
        )}
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-[#FAF9F5] border-b border-slate-200/60 overflow-hidden">
      <div className="container-custom">
        {/* Section Header */}
        <Reveal variant="fade-up" className="max-w-xl mb-12">
          <span className="section-tag">Parent & Student Voice</span>
          <h2 className="section-title">
            What Families Say About Our Mentorship
          </h2>
          <p className="section-description">
            Read how personalized guidance, patient tutors, and concept-first learning changed our students' confidence.
          </p>
        </Reveal>
      </div>

      {/* Continuous Right-to-Left Marquee Track */}
      <div className="testimonial-marquee-wrapper py-2">
        {/* Soft Side Edge Fades */}
        <div className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 lg:w-28 bg-gradient-to-r from-[#FAF9F5] to-transparent z-10" aria-hidden="true" />
        <div className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 lg:w-28 bg-gradient-to-l from-[#FAF9F5] to-transparent z-10" aria-hidden="true" />

        <div className="testimonial-marquee-track">
          {/* Primary card stream */}
          {TESTIMONIALS_DATA.map((item) => (
            <TestimonialCard key={`primary-${item.id}`} item={item} />
          ))}
          {/* Duplicate stream for seamless infinite loop */}
          {TESTIMONIALS_DATA.map((item) => (
            <div key={`clone-${item.id}`} aria-hidden="true" className="flex">
              <TestimonialCard item={item} />
            </div>
          ))}
        </div>
      </div>

      <div className="container-custom">
        {/* Disclaimer Note */}
        <p className="text-center text-[11px] text-slate-400 mt-8 italic">
          *Note: Demonstration testimonials formatted to illustrate the client review layout. Actual client feedback will be updated upon production release.
        </p>
      </div>
    </section>
  );
}

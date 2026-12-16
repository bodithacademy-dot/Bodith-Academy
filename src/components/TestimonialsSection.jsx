import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data/testimonials';
import Reveal from './Reveal';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-20 bg-[#FAF9F5] border-b border-slate-200/60 overflow-hidden">
      <div className="container-custom">
        
        {/* Section Header with Carousel Nav Controls */}
        <Reveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <span className="section-tag">Parent & Student Voice</span>
            <h2 className="section-title">
              What Families Say About Our Mentorship
            </h2>
            <p className="section-description">
              Read how personalized guidance, patient tutors, and concept-first learning changed our students' confidence.
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <button
              type="button"
              onClick={prevSlide}
              className="w-12 h-12 rounded-xl bg-white border border-slate-200/80 shadow-sm hover:bg-[#EEF2F7] flex items-center justify-center text-[#172B4D] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
              aria-label="Previous Testimonial"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="w-12 h-12 rounded-xl bg-white border border-slate-200/80 shadow-sm hover:bg-[#EEF2F7] flex items-center justify-center text-[#172B4D] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
              aria-label="Next Testimonial"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </Reveal>

        {/* Testimonials Carousel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Display 2 cards based on current index */}
          {[0, 1].map((offset) => {
            const index = (currentIndex + offset) % TESTIMONIALS_DATA.length;
            const item = TESTIMONIALS_DATA[index];
            return (
              <div
                key={`${item.id}-${currentIndex}`}
                className="animate-testimonial-in bg-white rounded-2xl border border-slate-200/90 hover:border-[#F28C28]/35 p-8 shadow-sm hover:shadow-lg flex flex-col justify-between transition-all duration-300"
              >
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
          })}
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex justify-center items-center gap-2">
          {TESTIMONIALS_DATA.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all ${
                currentIndex === i ? 'w-8 bg-[#F28C28]' : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Disclaimer Note */}
        <p className="text-center text-[11px] text-slate-400 mt-6 italic">
          *Note: Demonstration testimonials formatted to illustrate the client review layout. Actual client feedback will be updated upon production release.
        </p>

      </div>
    </section>
  );
}

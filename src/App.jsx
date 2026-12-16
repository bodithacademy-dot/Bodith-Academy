import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProgramsSection from './components/ProgramsSection';
import BenefitsSection from './components/BenefitsSection';
import HowItWorks from './components/HowItWorks';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import DemoBookingForm from './components/DemoBookingForm';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';

export default function App() {
  // Track prefilled program when "Book Demo" is clicked on a card
  const [prefilledProgram, setPrefilledProgram] = useState(null);

  // Handle when user clicks "Book Demo" on a program card
  const handleSelectProgramForDemo = (program) => {
    setPrefilledProgram(program);
    const demoEl = document.getElementById('book-demo');
    if (demoEl) {
      demoEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#172B4D] selection:bg-[#172B4D] selection:text-white">
      {/* Top Sticky Header */}
      <Header />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* Programs Grid Section */}
        <ProgramsSection
          onSelectProgramForDemo={handleSelectProgramForDemo}
        />

        {/* Why Choose Us: Teaching Methodology */}
        <BenefitsSection />

        {/* How It Works: 4-Step Process */}
        <HowItWorks />

        {/* About the Academy Platform */}
        <AboutSection />

        {/* Student & Parent Testimonials Carousel */}
        <TestimonialsSection />

        {/* Frequently Asked Questions */}
        <FAQSection />

        {/* Primary Lead Form: Book a Free Demo */}
        <DemoBookingForm prefilledProgram={prefilledProgram} />
      </main>

      {/* Refined Dark Footer */}
      <Footer />

      {/* Fixed Floating WhatsApp Lead Button */}
      <WhatsAppButton />
    </div>
  );
}

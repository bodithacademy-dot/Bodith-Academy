import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CourseFinder from './components/CourseFinder';
import ProgramsSection from './components/ProgramsSection';
import SubjectsSection from './components/SubjectsSection';
import BenefitsSection from './components/BenefitsSection';
import HowItWorks from './components/HowItWorks';
import TeachersSection from './components/TeachersSection';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import DemoBookingForm from './components/DemoBookingForm';
import ContactSection from './components/ContactSection';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';

export default function App() {
  // Course finder filter state passed to ProgramsSection
  const [finderFilters, setFinderFilters] = useState({
    grade: '',
    curriculum: '',
    subject: ''
  });

  // Track prefilled program or teacher when "Enquire Now" is clicked on a card
  const [prefilledProgram, setPrefilledProgram] = useState(null);
  const [prefilledTeacher, setPrefilledTeacher] = useState(null);

  // Handle when user clicks "View Courses" on a subject card
  const handleSelectSubjectFilter = (subjectName) => {
    setFinderFilters((prev) => ({
      ...prev,
      subject: subjectName
    }));
  };

  // Handle when user clicks "Enquire / Book Demo" on a program card
  const handleSelectProgramForDemo = (program) => {
    setPrefilledProgram(program);
    const demoEl = document.getElementById('book-demo');
    if (demoEl) {
      demoEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle when user clicks "Enquire" on a teacher card
  const handleSelectTeacherForDemo = (teacher) => {
    setPrefilledTeacher(teacher);
    const demoEl = document.getElementById('book-demo');
    if (demoEl) {
      demoEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-slate-900 selection:bg-indigo-600 selection:text-white">
      {/* Top Sticky Header */}
      <Header />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* Quick Course Finder Bar */}
        <CourseFinder
          onFilterChange={setFinderFilters}
          selectedFilters={finderFilters}
        />

        {/* Programs Grid Section */}
        <ProgramsSection
          activeFinderFilters={finderFilters}
          onSelectProgramForDemo={handleSelectProgramForDemo}
        />

        {/* Core Subjects We Teach */}
        <SubjectsSection
          onSelectSubjectFilter={handleSelectSubjectFilter}
        />

        {/* Why Choose Us: Teaching Methodology */}
        <BenefitsSection />

        {/* How It Works: 4-Step Process */}
        <HowItWorks />

        {/* Meet Our Teachers */}
        <TeachersSection
          onEnquireWithTeacher={handleSelectTeacherForDemo}
        />

        {/* About the Academy Platform */}
        <AboutSection />

        {/* Student & Parent Testimonials Carousel */}
        <TestimonialsSection />

        {/* Frequently Asked Questions */}
        <FAQSection />

        {/* Primary Lead Form: Book a Free Demo */}
        <DemoBookingForm
          prefilledProgram={prefilledProgram}
          prefilledTeacher={prefilledTeacher}
        />

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Refined Dark Footer */}
      <Footer />

      {/* Fixed Floating WhatsApp Lead Button */}
      <WhatsAppButton />
    </div>
  );
}

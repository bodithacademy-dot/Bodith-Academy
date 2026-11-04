import React, { useState, useMemo } from 'react';
import { GRADES, CURRICULA } from '../config/constants';

export default function CourseFinder({ onFilterChange, selectedFilters }) {
  const [selectedGrade, setSelectedGrade] = useState(selectedFilters.grade || '');
  const [selectedCurriculum, setSelectedCurriculum] = useState(selectedFilters.curriculum || '');
  const [selectedSubject, setSelectedSubject] = useState(selectedFilters.subject || '');

  // Dependent subject logic: Grades 11-12 specialize in Math and Physics; Grades 6-10 have Science and Social Studies
  const availableSubjects = useMemo(() => {
    const numGrade = parseInt(selectedGrade, 10);
    
    if (numGrade >= 11) {
      return [
        { id: "Mathematics", label: "Higher Mathematics" },
        { id: "Physics", label: "Senior Secondary Physics" },
        { id: "All", label: "All Senior Stream Subjects" }
      ];
    } else if (numGrade >= 9) {
      return [
        { id: "Mathematics", label: "Mathematics (Board Prep)" },
        { id: "Physics", label: "Physics" },
        { id: "Science", label: "General Science (Physics & Chem)" },
        { id: "Social Studies", label: "Social Studies" },
        { id: "All", label: "All Subjects" }
      ];
    } else {
      // Grades 6-8 or unselected
      return [
        { id: "Mathematics", label: "Foundation Mathematics" },
        { id: "Science", label: "Integrated Science" },
        { id: "Social Studies", label: "Social Studies" },
        { id: "Physics", label: "Introductory Physics (ICSE)" },
        { id: "All", label: "All Available Subjects" }
      ];
    }
  }, [selectedGrade]);

  const handleGradeChange = (e) => {
    const val = e.target.value;
    setSelectedGrade(val);
    // Reset subject if currently chosen subject isn't suitable
    const num = parseInt(val, 10);
    if (num >= 11 && (selectedSubject === 'Social Studies' || selectedSubject === 'Science')) {
      setSelectedSubject('');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    onFilterChange({
      grade: selectedGrade,
      curriculum: selectedCurriculum,
      subject: selectedSubject === 'All' ? '' : selectedSubject
    });

    // Scroll smoothly to programs
    const progEl = document.getElementById('programs');
    if (progEl) {
      progEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReset = () => {
    setSelectedGrade('');
    setSelectedCurriculum('');
    setSelectedSubject('');
    onFilterChange({ grade: '', curriculum: '', subject: '' });
  };

  return (
    <section id="course-finder" className="relative -mt-10 sm:-mt-14 z-30 mb-16">
      <div className="container-custom">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200/90 p-6 md:p-8 backdrop-blur-md">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-5 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-1">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <span>Quick Course Discovery</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                Find the Right Tuition Program for Your Child
              </h2>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">
              Select student grade, curriculum board, and target subject to view curated batches and syllabus roadmaps.
            </p>
          </div>

          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            
            {/* Dropdown 1: Grade */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="finder-grade" className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                1. Select Grade <span className="text-indigo-600">*</span>
              </label>
              <div className="relative">
                <select
                  id="finder-grade"
                  value={selectedGrade}
                  onChange={handleGradeChange}
                  className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white text-slate-800 text-sm font-medium py-3 px-3.5 pr-8 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all cursor-pointer appearance-none"
                  aria-label="Filter by Grade"
                >
                  <option value="">Any Grade (Grades 6–12)</option>
                  <optgroup label="Middle School Foundation">
                    <option value="6">Grade 6</option>
                    <option value="7">Grade 7</option>
                    <option value="8">Grade 8</option>
                  </optgroup>
                  <optgroup label="Secondary Board Preparation">
                    <option value="9">Grade 9</option>
                    <option value="10">Grade 10 (Board Exam)</option>
                  </optgroup>
                  <optgroup label="Senior Secondary Advanced">
                    <option value="11">Grade 11</option>
                    <option value="12">Grade 12 (Board Exam)</option>
                  </optgroup>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Dropdown 2: Curriculum */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="finder-curriculum" className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                2. Select Curriculum <span className="text-indigo-600">*</span>
              </label>
              <div className="relative">
                <select
                  id="finder-curriculum"
                  value={selectedCurriculum}
                  onChange={(e) => setSelectedCurriculum(e.target.value)}
                  className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white text-slate-800 text-sm font-medium py-3 px-3.5 pr-8 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all cursor-pointer appearance-none"
                  aria-label="Filter by Curriculum"
                >
                  <option value="">Any Curriculum / Board</option>
                  {CURRICULA.map((curr) => (
                    <option key={curr.id} value={curr.id}>
                      {curr.label}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Dropdown 3: Dependent Subject */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="finder-subject" className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                3. Target Subject
              </label>
              <div className="relative">
                <select
                  id="finder-subject"
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white text-slate-800 text-sm font-medium py-3 px-3.5 pr-8 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all cursor-pointer appearance-none"
                  aria-label="Filter by Subject"
                >
                  <option value="">All Relevant Subjects</option>
                  {availableSubjects.map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.label}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Action Buttons: Find & Clear */}
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="btn-primary flex-1 !py-3 text-sm font-bold shadow-md shadow-indigo-600/20"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <span>Find Programs</span>
              </button>

              {(selectedGrade || selectedCurriculum || selectedSubject) && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-3 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl border border-slate-200 transition-colors"
                  title="Reset Filters"
                  aria-label="Reset Course Filters"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                </button>
              )}
            </div>

          </form>

        </div>
      </div>
    </section>
  );
}

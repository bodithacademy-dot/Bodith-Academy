/**
 * EduNexa - Centralized Configuration & Configurable Constants
 * Update these placeholder values when official business information is supplied.
 */

export const BRAND_CONFIG = {
  BRAND_NAME: "EduNexa",
  TAGLINE: "Personalized Online Tuition for Grades 6–12",
  BADGE_TEXT: "CBSE · ICSE · IGCSE Specialist",
  LOGO_PATH: null, // Set to custom SVG or image path if available
  ESTABLISHED_NOTE: "Concept-First Academic Mentorship",
};

// Business Contact Information
export const BUSINESS_PHONE = "+91 95422 35313";
export const BUSINESS_PHONE_RAW = "919542235313";
export const BUSINESS_EMAIL = "mallagundlaprakash@gmail.com";
export const BUSINESS_LOCATION = "Online Live Classes – Nationwide & International (India-Based Tutors)";

// WhatsApp Integration Number
// International format without +, spaces, or punctuation
export const WHATSAPP_NUMBER = "919542235313"; // WhatsApp Business number

// Default prefilled message template
export const DEFAULT_WHATSAPP_MESSAGE = 
  "Hello EduNexa team! I would like to enquire about online tuition classes. Please share program details and schedule availability.";

// Social Links (Set to empty string or URL when official channels are verified)
export const SOCIAL_LINKS = {
  linkedin: "https://linkedin.com/company/edunexa-placeholder",
  youtube: "https://youtube.com/@edunexa-placeholder",
  instagram: "https://instagram.com/edunexa.placeholder",
  twitter: "https://x.com/edunexa_placeholder"
};

// Curriculum Options
export const CURRICULA = [
  { id: "Central Board (CBSE)", name: "Central Board (CBSE)", label: "Central Board (CBSE)" },
  { id: "ICSE", name: "ICSE", label: "ICSE" },
  { id: "IGCSE", name: "IGCSE", label: "IGCSE" },
  { id: "USA Curriculum", name: "USA Curriculum", label: "USA Curriculum" },
  { id: "Other State Boards", name: "Other State Boards", label: "Other State Boards" }
];

// Grade Tiers & Mapping
export const GRADES = [
  { value: "6", label: "Grade 6 (Middle School)", group: "Grades 6–8 Foundation" },
  { value: "7", label: "Grade 7 (Middle School)", group: "Grades 6–8 Foundation" },
  { value: "8", label: "Grade 8 (Middle School)", group: "Grades 6–8 Foundation" },
  { value: "9", label: "Grade 9 (Secondary)", group: "Grades 9–10 Board Focus" },
  { value: "10", label: "Grade 10 (Secondary Board)", group: "Grades 9–10 Board Focus" },
  { value: "11", label: "Grade 11 (Senior Secondary)", group: "Grades 11–12 Advanced" },
  { value: "12", label: "Grade 12 (Senior Secondary)", group: "Grades 11–12 Advanced" }
];

// Subject List with Curricula relevance
export const ALL_SUBJECTS = [
  { id: "math", name: "Mathematics", icon: "Calculator" },
  { id: "physics", name: "Physics", icon: "Atom" },
  { id: "science", name: "Science (Chem / Bio)", icon: "FlaskConical" },
  { id: "social", name: "Social Studies", icon: "Globe2" }
];

// Navigation Links
export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Find Course", href: "#course-finder" },
  { label: "Programs", href: "#programs" },
  { label: "Subjects", href: "#subjects" },
  { label: "Why Us", href: "#why-us" },
  { label: "Our Teachers", href: "#teachers" },
  { label: "About", href: "#about" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" }
];

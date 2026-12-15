import { WHATSAPP_NUMBER, DEFAULT_WHATSAPP_MESSAGE, BRAND_CONFIG } from '../config/constants';

/**
 * Clean phone number to ensure international format without +, spaces, or dashes
 */
export function sanitizePhoneNumber(phone) {
  if (!phone) return WHATSAPP_NUMBER;
  return phone.replace(/[^\d]/g, '');
}

/**
 * Generate a wa.me URL with properly URL-encoded text
 */
export function buildWhatsAppUrl(message, phoneNumber = WHATSAPP_NUMBER) {
  const cleanNumber = sanitizePhoneNumber(phoneNumber);
  const encodedText = encodeURIComponent(message || DEFAULT_WHATSAPP_MESSAGE);
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}

/**
 * Generate a prefilled WhatsApp enquiry URL for Demo Class Booking
 */
export function buildDemoWhatsAppUrl(formData) {
  const {
    studentName,
    parentName,
    mobile,
    email,
    grade,
    curriculum,
    subject,
    preferredDate,
    preferredTime
  } = formData;

  const lines = [
    `*🎓 Free Demo Class Request — ${BRAND_CONFIG.BRAND_NAME}*`,
    `----------------------------------------`,
    `• *Student Name:* ${studentName || 'Not specified'}`,
    `• *Parent/Guardian:* ${parentName || 'Not specified'}`,
    `• *Grade:* Grade ${grade || 'Not specified'}`,
    `• *Curriculum / Board:* ${curriculum || 'Not specified'}`,
    `• *Subject Requested:* ${subject || 'Not specified'}`,
    `• *Parent Mobile:* ${mobile || 'Not specified'}`,
    email ? `• *Email:* ${email}` : null,
    preferredDate ? `• *Preferred Date:* ${preferredDate}` : null,
    preferredTime ? `• *Preferred Time:* ${preferredTime}` : null,
    `----------------------------------------`,
    `_Hello ${BRAND_CONFIG.BRAND_NAME} Academic Counselor! I would like to schedule a free demo session based on these details. Please connect with available slots._`
  ].filter(Boolean);

  const message = lines.join('\n');
  return buildWhatsAppUrl(message);
}

/**
 * Generate a prefilled WhatsApp enquiry for a specific program
 */
export function buildProgramWhatsAppUrl(program) {
  const message = 
    `Hello ${BRAND_CONFIG.BRAND_NAME}! I am interested in enrolling in the *${program.title}* (${program.gradeRange}, ${program.curriculums.join('/')}). Could you please share batch timings, teacher profiles, and enrollment steps?`;
  return buildWhatsAppUrl(message);
}

/**
 * Generate a prefilled WhatsApp enquiry for a specific teacher
 */
export function buildTeacherWhatsAppUrl(teacher) {
  const message = 
    `Hello ${BRAND_CONFIG.BRAND_NAME}! I would like to enquire about classes taught by *${teacher.name}* (${teacher.roleBadge} for ${teacher.grades}). Please share available slots.`;
  return buildWhatsAppUrl(message);
}

/**
 * Helper to open WhatsApp securely in a new tab
 */
export function openWhatsAppChat(url) {
  window.open(url, '_blank', 'noopener,noreferrer');
}

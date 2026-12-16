import { WHATSAPP_NUMBER, DEFAULT_WHATSAPP_MESSAGE, BRAND_CONFIG } from '../config/constants';

/**
 * Strip ASCII control characters and cap field length for safe message construction.
 */
export function sanitizeMessageText(value, maxLength = 200) {
  if (typeof value !== 'string') return '';
  // Remove non-printable control characters while keeping normal spaces
  return value
    .replace(/[\x00-\x1F\x7F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Clean phone number to ensure international format without +, spaces, or dashes
 */
export function sanitizePhoneNumber(phone) {
  if (typeof phone !== 'string') return WHATSAPP_NUMBER;
  const digits = phone.replace(/[^\d]/g, '');
  if (digits.length < 7 || digits.length > 15) return WHATSAPP_NUMBER;
  return digits;
}

/**
 * Generate a wa.me URL with properly URL-encoded text
 */
export function buildWhatsAppUrl(message, phoneNumber = WHATSAPP_NUMBER) {
  const cleanNumber = sanitizePhoneNumber(phoneNumber);
  const rawMessage = typeof message === 'string' && message.trim() ? message : DEFAULT_WHATSAPP_MESSAGE;
  const boundedMessage = rawMessage.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').slice(0, 1500);
  const encodedText = encodeURIComponent(boundedMessage);
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}

/**
 * Generate a prefilled WhatsApp enquiry URL for Demo Class Booking
 */
export function buildDemoWhatsAppUrl(formData) {
  const studentName = sanitizeMessageText(formData?.studentName, 80);
  const parentName = sanitizeMessageText(formData?.parentName, 80);
  const mobile = sanitizeMessageText(formData?.mobile, 15);
  const email = sanitizeMessageText(formData?.email, 120);
  const grade = sanitizeMessageText(formData?.grade, 10);
  const curriculum = sanitizeMessageText(formData?.curriculum, 60);
  const subject = sanitizeMessageText(formData?.subject, 60);
  const preferredDate = sanitizeMessageText(formData?.preferredDate, 20);
  const preferredTime = sanitizeMessageText(formData?.preferredTime, 50);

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

  return buildWhatsAppUrl(lines.join('\n'));
}

/**
 * Generate a prefilled WhatsApp enquiry for a specific program
 */
export function buildProgramWhatsAppUrl(program) {
  const title = sanitizeMessageText(program?.title, 120);
  const gradeRange = sanitizeMessageText(program?.gradeRange, 40);
  const curricula = Array.isArray(program?.curriculums)
    ? program.curriculums.map((c) => sanitizeMessageText(c, 30)).filter(Boolean).join('/')
    : '';
  const message =
    `Hello ${BRAND_CONFIG.BRAND_NAME}! I am interested in enrolling in the *${title}* (${gradeRange}, ${curricula}). Could you please share batch timings, teacher profiles, and enrollment steps?`;
  return buildWhatsAppUrl(message);
}

/**
 * Generate a prefilled WhatsApp enquiry for a specific teacher
 */
export function buildTeacherWhatsAppUrl(teacher) {
  const name = sanitizeMessageText(teacher?.name, 80);
  const roleBadge = sanitizeMessageText(teacher?.roleBadge, 60);
  const grades = sanitizeMessageText(teacher?.grades, 40);
  const message =
    `Hello ${BRAND_CONFIG.BRAND_NAME}! I would like to enquire about classes taught by *${name}* (${roleBadge} for ${grades}). Please share available slots.`;
  return buildWhatsAppUrl(message);
}

/**
 * Helper to open only verified wa.me URLs securely in a new tab
 */
export function openWhatsAppChat(url) {
  if (typeof url !== 'string' || !url.startsWith('https://wa.me/')) {
    return;
  }
  const win = window.open(url, '_blank', 'noopener,noreferrer');
  if (win) {
    win.opener = null;
  }
}

import { INQUIRY_TOPICS } from '../models/Inquiry.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function stripControlChars(str) {
  let out = '';
  for (let i = 0; i < str.length; i += 1) {
    const code = str.charCodeAt(i);
    const isAllowedWhitespace = code === 9 || code === 10 || code === 13;
    if (isAllowedWhitespace || (code >= 32 && code !== 127)) {
      out += str[i];
    }
  }
  return out;
}

export function sanitizeText(value, { preserveNewlines = false } = {}) {
  if (typeof value !== 'string') return '';
  let cleaned = stripControlChars(value).replace(/[<>]/g, '');
  if (!preserveNewlines) {
    cleaned = cleaned.replace(/\s+/g, ' ');
  } else {
    cleaned = cleaned.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n');
  }
  return cleaned.trim();
}

export function validateInquiryPayload(body) {
  const errors = {};
  const payload = body && typeof body === 'object' ? body : {};

  const name = sanitizeText(payload.name);
  const email = sanitizeText(payload.email).toLowerCase();
  const topic = sanitizeText(payload.topic) || 'General';
  const message = sanitizeText(payload.message, { preserveNewlines: true });

  if (name.length < 2 || name.length > 80) {
    errors.name = 'Name must be between 2 and 80 characters.';
  }

  if (!email || email.length > 160 || !EMAIL_RE.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!INQUIRY_TOPICS.includes(topic)) {
    errors.topic = `Topic must be one of: ${INQUIRY_TOPICS.join(', ')}.`;
  }

  if (message.length < 10 || message.length > 2000) {
    errors.message = 'Message must be between 10 and 2000 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: { name, email, topic, message },
  };
}

export function validateAssistantPayload(body) {
  const payload = body && typeof body === 'object' ? body : {};
  const question = sanitizeText(payload.question);
  const source = payload.source === 'drawer' ? 'drawer' : 'inline';

  if (question.length < 2 || question.length > 300) {
    return {
      valid: false,
      errors: { question: 'Question must be between 2 and 300 characters.' },
      data: null,
    };
  }

  return {
    valid: true,
    errors: {},
    data: { question, source },
  };
}

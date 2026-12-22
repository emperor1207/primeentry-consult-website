import type { ConsultationPayload, ContactPayload, FieldErrors } from '../types';

/**
 * Validation shared by the browser (instant feedback) and the Netlify function (the authoritative check).
 * Pure TypeScript: no DOM, no Node APIs.
 */

export const SERVICE_OPTIONS = [
  'EB-2 NIW', 'EB-1A', 'O-1A', 'O-1B', 'E-2', 'L-1A', 'H-1B', 'F-1', 'TN',
  'RFE / NOID documentation support', 'Immigration-related business plan', 'Professional plan',
  'Five-year financial projections', 'Market research', 'Business feasibility study', 'Evidence indexing',
  'Document organization', 'Career and achievement narrative', 'Not sure yet',
] as const;

export const TOPIC_OPTIONS = ['General question', 'Business inquiry', 'Question about a sample', 'Follow-up to a consultation', 'Other'] as const;
export const CONTACT_METHODS = ['email', 'whatsapp'] as const;

export const LIMITS = { name: 100, email: 254, description: 1000, message: 2000, minDescription: 20, minMessage: 10, maxDaysAhead: 90 } as const;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const TZ_RE = /^[A-Za-z0-9_+\-/]{1,64}$/;
// eslint-disable-next-line no-control-regex
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export const clean = (v: unknown, max: number): string =>
  typeof v === 'string' ? v.replace(CONTROL_RE, '').replace(/\r\n?/g, '\n').trim().slice(0, max) : '';

const luhn = (digits: string): boolean => {
  let sum = 0, alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = Number(digits[i]);
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n; alt = !alt;
  }
  return sum % 10 === 0;
};

/** Detects obviously sensitive identifiers so they are never accepted through a public form. */
export const looksSensitive = (text: string): boolean => {
  if (/\b\d{3}[-\s]\d{2}[-\s]\d{4}\b/.test(text)) return true;                      // SSN-style
  if (/\bpassport\s*(no\.?|number|#|num)\s*[:#]?\s*[A-Z0-9]{6,9}\b/i.test(text)) return true;
  if (/\bA[-\s]?\d{8,9}\b/.test(text)) return true;                                    // A-number
  if (/\b(EAC|WAC|LIN|SRC|IOE|MSC|NBC|YSC)\s?\d{10}\b/i.test(text)) return true;     // USCIS receipt number
  for (const m of text.matchAll(/\b(?:\d[ -]?){13,19}\b/g)) {                           // payment card (Luhn-checked)
    const digits = m[0].replace(/\D/g, '');
    if (digits.length >= 13 && digits.length <= 19 && luhn(digits)) return true;
  }
  if (/\b(iban|routing number|account number|cvv|cvc)\b/i.test(text)) return true;
  return false;
};

const urlCount = (text: string) => (text.match(/https?:\/\/|www\./gi) || []).length;
export const SENSITIVE_MESSAGE = 'This looks like sensitive information (such as an ID, receipt, card or account number). Please remove it. We will arrange a secure way to exchange documents later.';

const todayISO = (now: number) => new Date(now).toISOString().slice(0, 10);
const isRealDate = (s: string) => { const d = new Date(`${s}T00:00:00Z`); return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s; };

export type Result<T> = { ok: true; data: T } | { ok: false; errors: FieldErrors<T> };

export function validateConsultation(input: unknown, now: number = Date.now()): Result<ConsultationPayload> {
  const i = (input ?? {}) as Record<string, unknown>;
  const data: ConsultationPayload = {
    name: clean(i.name, LIMITS.name),
    email: clean(i.email, LIMITS.email).toLowerCase(),
    service: clean(i.service, 80),
    description: clean(i.description, LIMITS.description),
    contactMethod: (CONTACT_METHODS as readonly string[]).includes(String(i.contactMethod)) ? (i.contactMethod as 'email' | 'whatsapp') : 'email',
    date: clean(i.date, 10),
    time: clean(i.time, 5),
    timezone: clean(i.timezone, 64),
    consent: i.consent === true,
  };
  const e: FieldErrors<ConsultationPayload> = {};
  if (data.name.length < 2) e.name = 'Please enter your full name.';
  else if (/[<>]/.test(data.name)) e.name = 'Names cannot contain < or > characters.';
  if (!data.email) e.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(data.email)) e.email = 'Please enter a valid email address, for example name@example.com.';
  if (!(SERVICE_OPTIONS as readonly string[]).includes(data.service)) e.service = 'Please choose a service of interest.';
  if (data.description.length < LIMITS.minDescription) e.description = `Please describe your project in at least ${LIMITS.minDescription} characters.`;
  else if (looksSensitive(data.description)) e.description = SENSITIVE_MESSAGE;
  else if (urlCount(data.description) > 2) e.description = 'Please include no more than two links.';
  if (!DATE_RE.test(data.date) || !isRealDate(data.date)) e.date = 'Please choose a preferred date.';
  else {
    const t = todayISO(now);
    const max = todayISO(now + LIMITS.maxDaysAhead * 86_400_000);
    if (data.date < t) e.date = 'Please choose today or a future date.';
    else if (data.date > max) e.date = `Please choose a date within the next ${LIMITS.maxDaysAhead} days.`;
  }
  if (!TIME_RE.test(data.time)) e.time = 'Please choose a preferred time.';
  if (!TZ_RE.test(data.timezone)) e.timezone = 'Please select your time zone.';
  if (!data.consent) e.consent = 'Please confirm that you have read the privacy notice.';
  return Object.keys(e).length ? { ok: false, errors: e } : { ok: true, data };
}

export function validateContact(input: unknown): Result<ContactPayload> {
  const i = (input ?? {}) as Record<string, unknown>;
  const data: ContactPayload = {
    name: clean(i.name, LIMITS.name),
    email: clean(i.email, LIMITS.email).toLowerCase(),
    topic: clean(i.topic, 60),
    message: clean(i.message, LIMITS.message),
    consent: i.consent === true,
  };
  const e: FieldErrors<ContactPayload> = {};
  if (data.name.length < 2) e.name = 'Please enter your full name.';
  else if (/[<>]/.test(data.name)) e.name = 'Names cannot contain < or > characters.';
  if (!data.email) e.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(data.email)) e.email = 'Please enter a valid email address, for example name@example.com.';
  if (!(TOPIC_OPTIONS as readonly string[]).includes(data.topic)) e.topic = 'Please choose a topic.';
  if (data.message.length < LIMITS.minMessage) e.message = `Please write at least ${LIMITS.minMessage} characters.`;
  else if (looksSensitive(data.message)) e.message = SENSITIVE_MESSAGE;
  else if (urlCount(data.message) > 2) e.message = 'Please include no more than two links.';
  if (!data.consent) e.consent = 'Please confirm that you have read the privacy notice.';
  return Object.keys(e).length ? { ok: false, errors: e } : { ok: true, data };
}

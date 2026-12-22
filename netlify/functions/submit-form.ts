/**
 * Netlify Function: receives consultation requests and contact messages and forwards them to the business inbox.
 *
 * Privacy/security design
 *  - Nothing is stored in a database. The message is emailed and then discarded.
 *  - Message contents are NEVER logged (only coarse error codes).
 *  - Server-side validation (same rules as the browser), honeypot, minimum-fill-time, per-IP rate limit, size limit,
 *    origin check, and rejection of obviously sensitive identifiers.
 *  - SMTP credentials come only from environment variables (never shipped to the browser).
 *  - Returns { ok: true } ONLY after the mail provider accepts the message.
 */
import nodemailer from 'nodemailer';
import { validateConsultation, validateContact } from '../../src/lib/validation';
import type { ConsultationPayload, ContactPayload } from '../../src/types';

type Env = Record<string, string | undefined>;
export interface Mail { from: string; to: string; replyTo: string; subject: string; text: string }
export interface Deps { send: (mail: Mail, env: Env) => Promise<void>; env: Env; now: () => number }

const MAX_BODY_BYTES = 12_000;
const MIN_FILL_MS = 2_500;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').slice(0, 120);

function rateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // bound memory
  return recent.length > MAX_PER_WINDOW;
}

function originAllowed(req: Request, env: Env): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true; // same-origin form posts from some browsers omit it; other checks still apply
  const allowed = (env.ALLOWED_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  try {
    const o = new URL(origin);
    if (allowed.length) return allowed.includes(o.origin);
    const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host') ?? new URL(req.url).host;
    return o.host === host || o.hostname === 'localhost';
  } catch { return false; }
}

const consultationText = (d: ConsultationPayload) => [
  'New CONSULTATION REQUEST (not yet confirmed to the client)',
  '',
  `Name: ${d.name}`, `Email: ${d.email}`, `Service of interest: ${d.service}`,
  `Preferred contact method: ${d.contactMethod}`,
  `Preferred date: ${d.date}`, `Preferred time: ${d.time} (${d.timezone})`,
  '', 'Project description:', d.description,
  '', '---', 'Sent from the PrimeEntry Consult website. Reply to this email to reach the client. Confirm the booking in writing only when you are ready to commit to the time.',
].join('\n');

const contactText = (d: ContactPayload) => [
  'New CONTACT MESSAGE', '', `Name: ${d.name}`, `Email: ${d.email}`, `Topic: ${d.topic}`, '', 'Message:', d.message,
  '', '---', 'Sent from the PrimeEntry Consult website. Reply to this email to reach the sender.',
].join('\n');

export function createHandler(deps: Deps) {
  return async (req: Request, context?: { ip?: string }): Promise<Response> => {
    const { env, now } = deps;
    if (req.method !== 'POST') return json(405, { ok: false, error: 'method_not_allowed' });
    if (!originAllowed(req, env)) return json(403, { ok: false, error: 'forbidden' });

    const ip = context?.ip ?? req.headers.get('x-nf-client-connection-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
    if (rateLimited(ip, now())) return json(429, { ok: false, error: 'rate_limited' });

    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) return json(413, { ok: false, error: 'too_large' });

    let body: { kind?: string; payload?: unknown; hp?: unknown; elapsed?: unknown };
    try { body = JSON.parse(raw); } catch { return json(400, { ok: false, error: 'bad_json' }); }

    // Anti-spam: bots tend to fill the hidden field and submit instantly. Respond as if successful so they learn nothing.
    if (typeof body.hp === 'string' && body.hp.length > 0) return json(200, { ok: true });
    if (typeof body.elapsed !== 'number' || body.elapsed < MIN_FILL_MS) return json(422, { ok: false, errors: { form: 'Please take a moment to review your message and submit again.' } });

    let subject: string, text: string, replyTo: string;
    if (body.kind === 'consultation') {
      const r = validateConsultation(body.payload, now());
      if (!r.ok) return json(422, { ok: false, errors: r.errors });
      subject = `[PrimeEntry] Consultation request: ${oneLine(r.data.service)}`; text = consultationText(r.data); replyTo = r.data.email;
    } else if (body.kind === 'contact') {
      const r = validateContact(body.payload);
      if (!r.ok) return json(422, { ok: false, errors: r.errors });
      subject = `[PrimeEntry] ${oneLine(r.data.topic)}`; text = contactText(r.data); replyTo = r.data.email;
    } else return json(400, { ok: false, error: 'bad_kind' });

    const to = env.MAIL_TO; const user = env.SMTP_USER;
    if (!to || !user || !env.SMTP_PASS || !env.SMTP_HOST) return json(503, { ok: false, error: 'not_configured' });

    try {
      await deps.send({ from: `PrimeEntry Website <${user}>`, to, replyTo, subject, text }, env);
      return json(200, { ok: true });
    } catch (err) {
      console.error('mail_failed', (err as { code?: string }).code ?? 'unknown'); // never log content
      return json(502, { ok: false, error: 'mail_failed' });
    }
  };
}

const sendWithSmtp: Deps['send'] = async (mail, env) => {
  const port = Number(env.SMTP_PORT ?? 465);
  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST, port, secure: port === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000,
  });
  await transport.sendMail(mail);
};

const handler = createHandler({ send: sendWithSmtp, env: process.env, now: () => Date.now() });
export default handler;

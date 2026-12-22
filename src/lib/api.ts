import type { ConsultationPayload, ContactPayload, FormKind } from '../types';

const ENDPOINT = '/.netlify/functions/submit-form';

export type SubmitOutcome =
  | { status: 'sent' }
  | { status: 'invalid'; errors: Record<string, string> }
  | { status: 'unavailable'; message: string };

interface Guard { honeypot: string; openedAt: number }

/**
 * Sends a form to the serverless function. Returns 'sent' ONLY when the server confirms the message was handed to the
 * mail provider, so the UI never claims a request was recorded when it was not.
 */
export async function submitForm(kind: FormKind, payload: ConsultationPayload | ContactPayload, guard: Guard): Promise<SubmitOutcome> {
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind, payload, hp: guard.honeypot, elapsed: Date.now() - guard.openedAt }),
    });
    let json: { ok?: boolean; errors?: Record<string, string>; error?: string } = {};
    try { json = await res.json(); } catch { /* non-JSON response */ }
    if (res.ok && json.ok) return { status: 'sent' };
    if (res.status === 422 && json.errors) return { status: 'invalid', errors: json.errors };
    if (res.status === 429) return { status: 'unavailable', message: 'Too many requests from your connection. Please wait a few minutes and try again, or contact us by email or WhatsApp.' };
    return { status: 'unavailable', message: 'We could not send your request right now. Nothing has been recorded. Please try again later or contact us by email or WhatsApp.' };
  } catch {
    return { status: 'unavailable', message: 'We could not reach the server. Nothing has been recorded. Please check your connection or contact us by email or WhatsApp.' };
  }
}

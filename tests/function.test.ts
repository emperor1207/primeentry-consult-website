import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { createHandler, type Mail } from '../netlify/functions/submit-form';

const ENV = { SMTP_HOST: 'smtp.test', SMTP_USER: 'site@test.com', SMTP_PASS: 'secret', MAIL_TO: 'owner@test.com' };
const NOW = Date.UTC(2026, 11, 20, 12, 0, 0);
const consult = { name: 'Jane Doe', email: 'jane@example.com', service: 'E-2', description: 'I need a business plan for an E-2 investor filing.', contactMethod: 'whatsapp', date: '2026-12-30', time: '10:00', timezone: 'America/New_York', consent: true };

let sent: Mail[] = [];
const mk = (over: { env?: Record<string, string | undefined>; fail?: boolean } = {}) =>
  createHandler({ env: over.env ?? ENV, now: () => NOW, send: async (m) => { if (over.fail) throw Object.assign(new Error('boom'), { code: 'EAUTH' }); sent.push(m); } });
const post = (body: unknown, headers: Record<string, string> = {}) =>
  new Request('https://site.test/.netlify/functions/submit-form', { method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://site.test', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) });
let ipN = 0; const ctx = () => ({ ip: `10.0.0.${++ipN}` });

beforeEach(() => { sent = []; });

test('valid consultation is emailed and only then reports ok', async () => {
  const res = await mk()(post({ kind: 'consultation', payload: consult, hp: '', elapsed: 9000 }), ctx());
  assert.equal(res.status, 200); assert.deepEqual(await res.json(), { ok: true });
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, 'owner@test.com'); assert.equal(sent[0].replyTo, 'jane@example.com');
  assert.match(sent[0].subject, /Consultation request: E-2/); assert.match(sent[0].text, /not yet confirmed/);
});
test('contact message is emailed', async () => {
  const res = await mk()(post({ kind: 'contact', payload: { name: 'Al Bo', email: 'a@b.co', topic: 'Business inquiry', message: 'We would like to discuss a project.', consent: true }, hp: '', elapsed: 9000 }), ctx());
  assert.equal(res.status, 200); assert.equal(sent.length, 1);
});
test('honeypot: pretends success but sends nothing', async () => {
  const res = await mk()(post({ kind: 'consultation', payload: consult, hp: 'http://spam', elapsed: 9000 }), ctx());
  assert.equal(res.status, 200); assert.equal(sent.length, 0);
});
test('too-fast submission is rejected', async () => {
  const res = await mk()(post({ kind: 'consultation', payload: consult, hp: '', elapsed: 300 }), ctx());
  assert.equal(res.status, 422); assert.equal(sent.length, 0);
});
test('invalid payload returns field errors and sends nothing', async () => {
  const res = await mk()(post({ kind: 'consultation', payload: { ...consult, email: 'bad' }, hp: '', elapsed: 9000 }), ctx());
  assert.equal(res.status, 422); const j = await res.json(); assert.ok(j.errors.email); assert.equal(sent.length, 0);
});
test('missing SMTP config returns 503 and never claims success', async () => {
  const res = await mk({ env: {} })(post({ kind: 'consultation', payload: consult, hp: '', elapsed: 9000 }), ctx());
  assert.equal(res.status, 503); assert.equal((await res.json()).ok, false);
});
test('mail failure returns 502 and does not leak content in logs', async () => {
  const logs: unknown[][] = []; const orig = console.error; console.error = (...a: unknown[]) => { logs.push(a); };
  try {
    const res = await mk({ fail: true })(post({ kind: 'consultation', payload: consult, hp: '', elapsed: 9000 }), ctx());
    assert.equal(res.status, 502);
  } finally { console.error = orig; }
  const logged = JSON.stringify(logs);
  assert.ok(!logged.includes('jane@example.com') && !logged.includes('business plan'), 'no PII in logs');
});
test('non-POST, bad JSON, wrong kind, oversize, bad origin', async () => {
  const h = mk();
  assert.equal((await h(new Request('https://site.test/x', { method: 'GET' }), ctx())).status, 405);
  assert.equal((await h(post('{not json'), ctx())).status, 400);
  assert.equal((await h(post({ kind: 'other', payload: {}, hp: '', elapsed: 9000 }), ctx())).status, 400);
  assert.equal((await h(post({ kind: 'contact', payload: { message: 'x'.repeat(20000) }, hp: '', elapsed: 9000 }), ctx())).status, 413);
  assert.equal((await h(post({ kind: 'contact', payload: {}, hp: '', elapsed: 9000 }, { origin: 'https://evil.test' }), ctx())).status, 403);
});
test('per-IP rate limit kicks in after 5 requests', async () => {
  const h = mk(); const fixed = { ip: '203.0.113.9' }; const codes: number[] = [];
  for (let i = 0; i < 7; i++) codes.push((await h(post({ kind: 'consultation', payload: consult, hp: '', elapsed: 9000 }), fixed)).status);
  assert.deepEqual(codes.slice(0, 5), [200, 200, 200, 200, 200]); assert.equal(codes[5], 429); assert.equal(codes[6], 429);
});
test('header injection attempt in name cannot create new headers', async () => {
  await mk()(post({ kind: 'contact', payload: { name: 'Eve\r\nBcc: x@y.z', email: 'e@e.co', topic: 'Other', message: 'Just a normal message here.', consent: true }, hp: '', elapsed: 9000 }), ctx());
  assert.ok(sent.every((m) => !/[\r\n]/.test(m.subject) && !/[\r\n]/.test(m.replyTo)));
});

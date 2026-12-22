import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateConsultation, validateContact, looksSensitive } from '../src/lib/validation';

const NOW = Date.UTC(2026, 11, 20, 12, 0, 0); // 2026-12-20
const good = { name: 'Jane Doe', email: 'Jane@Example.com', service: 'EB-2 NIW', description: 'I would like help organizing a proposed endeavor statement.', contactMethod: 'email', date: '2026-12-28', time: '14:30', timezone: 'Africa/Lagos', consent: true };

test('valid consultation passes and normalises email', () => {
  const r = validateConsultation(good, NOW);
  assert.equal(r.ok, true);
  if (r.ok) assert.equal(r.data.email, 'jane@example.com');
});
test('rejects bad email, short name, unknown service', () => {
  const r = validateConsultation({ ...good, email: 'nope', name: 'J', service: 'Hack' }, NOW);
  assert.equal(r.ok, false);
  if (!r.ok) { assert.ok(r.errors.email); assert.ok(r.errors.name); assert.ok(r.errors.service); }
});
test('rejects past dates, far-future dates and impossible dates', () => {
  for (const date of ['2026-12-19', '2027-06-01', '2026-02-30', '']) {
    const r = validateConsultation({ ...good, date }, NOW);
    assert.equal(r.ok, false, date);
  }
  assert.equal(validateConsultation({ ...good, date: '2026-12-20' }, NOW).ok, true); // today allowed
});
test('rejects invalid time / missing consent / HTML in name', () => {
  assert.equal(validateConsultation({ ...good, time: '25:00' }, NOW).ok, false);
  assert.equal(validateConsultation({ ...good, consent: false }, NOW).ok, false);
  assert.equal(validateConsultation({ ...good, name: '<script>x</script>' }, NOW).ok, false);
});
test('detects sensitive identifiers but not normal text', () => {
  assert.equal(looksSensitive('my ssn is 123-45-6789'), true);
  assert.equal(looksSensitive('Passport number: X1234567'), true);
  assert.equal(looksSensitive('A-number A123456789'), true);
  assert.equal(looksSensitive('receipt EAC2512345678'), true);
  assert.equal(looksSensitive('card 4111 1111 1111 1111'), true);   // valid Luhn test number
  assert.equal(looksSensitive('order 1234 5678 9012 3456'), false); // fails Luhn
  assert.equal(looksSensitive('I have 12 years of experience and 3 publications since 2019.'), false);
});
test('sensitive data in description is rejected', () => {
  const r = validateConsultation({ ...good, description: 'Please see my SSN 123-45-6789 for details about me' }, NOW);
  assert.equal(r.ok, false);
});
test('link spam is rejected', () => {
  const r = validateContact({ name: 'Bot', email: 'b@b.co', topic: 'General question', message: 'http://a.com http://b.com http://c.com buy now please', consent: true });
  assert.equal(r.ok, false);
});
test('contact form valid + invalid topic', () => {
  assert.equal(validateContact({ name: 'Al Bo', email: 'a@b.co', topic: 'General question', message: 'Hello, I have a question.', consent: true }).ok, true);
  assert.equal(validateContact({ name: 'Al Bo', email: 'a@b.co', topic: 'Nope', message: 'Hello, I have a question.', consent: true }).ok, false);
});
test('control characters are stripped and length is capped', () => {
  const r = validateConsultation({ ...good, name: 'Jane\u0000 Doe', description: 'x'.repeat(5000) }, NOW);
  assert.equal(r.ok, true);
  if (r.ok) { assert.equal(r.data.name, 'Jane Doe'); assert.equal(r.data.description.length, 1000); }
});

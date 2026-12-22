import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { CheckField, Honeypot, SelectField, TextArea, TextField } from './Field';
import { useFormSubmit } from './useFormSubmit';
import { ErrorSummary } from './ErrorSummary';
import { TOPIC_OPTIONS, validateContact, LIMITS } from '../../lib/validation';
import { Button } from '../ui/Button';

const labels: Record<string, string> = { name: 'Full name', email: 'Email', topic: 'Topic', message: 'Message', consent: 'Consent', form: 'Form' };

export function ContactForm({ defaultTopic = '' }: { defaultTopic?: string }) {
  const [v, setV] = useState({ name: '', email: '', topic: defaultTopic, message: '', consent: false });
  const f = useFormSubmit('contact', validateContact);
  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => setV((p) => ({ ...p, [k]: val }));
  const onSubmit = (e: FormEvent) => { e.preventDefault(); void f.submit(v); };
  if (f.status === 'sent') {
    return (
      <div role="status" className="rounded-xl border border-gold/50 bg-[#FBF7EE] p-8 text-center">
        <CheckCircle2 aria-hidden="true" className="mx-auto text-gold-700" size={40} strokeWidth={1.5} />
        <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">Message sent</h3>
        <p className="mx-auto mt-2 max-w-md text-ink/80">Thank you. Your message was delivered to PrimeEntry Consult. We will reply by email. Please note that a reply is not a confirmation of engagement.</p>
        <Button className="mt-5" variant="secondary" onClick={() => { f.reset(); setV({ ...v, message: '', consent: false }); }}>Send another message</Button>
      </div>
    );
  }
  const e = f.errors;
  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-6 rounded-xl border border-navy/10 bg-white p-6 shadow-card sm:p-8">
      <ErrorSummary innerRef={f.summary} errors={e} message={f.message} labels={labels} />
      <p className="rounded-md bg-paper px-4 py-3 text-sm text-ink/80"><strong>Please do not include</strong> passport numbers, immigration forms, SSNs or bank details. Fields marked * are required.</p>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Full name" required autoComplete="name" value={v.name} onChange={(x) => set('name', x.target.value)} error={e.name} maxLength={LIMITS.name} />
        <TextField label="Email address" required type="email" autoComplete="email" inputMode="email" value={v.email} onChange={(x) => set('email', x.target.value)} error={e.email} maxLength={LIMITS.email} />
      </div>
      <SelectField label="Topic" required value={v.topic} onChange={(x) => set('topic', x.target.value)} error={e.topic} options={TOPIC_OPTIONS} placeholder="Select a topic" />
      <TextArea label="Message" required rows={6} value={v.message} onChange={(x) => set('message', x.target.value)} error={e.message} maxLength={LIMITS.message} hint={`${v.message.length}/${LIMITS.message} characters.`} />
      <Honeypot value={f.hp} onChange={f.setHp} />
      <CheckField checked={v.consent} onChange={(x) => set('consent', x.target.checked)} error={e.consent}>
        I have read the <Link to="/privacy-policy" className="font-semibold text-gold-700 underline">Privacy Policy</Link>.
      </CheckField>
      <Button type="submit" arrow={f.status !== 'submitting'} disabled={f.status === 'submitting'}>{f.status === 'submitting' ? <><Loader2 aria-hidden="true" className="animate-spin" size={18} /> Sending&hellip;</> : 'Send message'}</Button>
    </form>
  );
}

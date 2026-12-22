import { useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CheckField, Honeypot, SelectField, TextArea, TextField } from './Field';
import { useFormSubmit } from './useFormSubmit';
import { ErrorSummary } from './ErrorSummary';
import { SERVICE_OPTIONS, validateConsultation, LIMITS } from '../../lib/validation';
import { site } from '../../data/site';
import { Button } from '../ui/Button';

const labels: Record<string, string> = { name: 'Full name', email: 'Email', service: 'Service', description: 'Project description', date: 'Preferred date', time: 'Preferred time', timezone: 'Time zone', consent: 'Consent', form: 'Form' };
const iso = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

const zones = (): string[] => {
  try { const z = (Intl as unknown as { supportedValuesOf?: (k: string) => string[] }).supportedValuesOf?.('timeZone'); if (z?.length) return z; } catch { /* ignore */ }
  return ['UTC', 'America/New_York', 'America/Chicago', 'America/Los_Angeles', 'Europe/London', 'Africa/Lagos', 'Asia/Dubai', 'Asia/Kolkata'];
};

export function ConsultationForm({ defaultService = '' }: { defaultService?: string }) {
  const tz = useMemo(() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; } }, []);
  const list = useMemo(() => { const z = zones(); return z.includes(tz) ? z : [tz, ...z]; }, [tz]);
  const today = iso(new Date()); const max = iso(new Date(Date.now() + LIMITS.maxDaysAhead * 86400000));
  const [v, setV] = useState({ name: '', email: '', service: defaultService, description: '', contactMethod: 'email', date: '', time: '', timezone: tz, consent: false });
  const f = useFormSubmit('consultation', validateConsultation);
  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => setV((p) => ({ ...p, [k]: val }));
  const onSubmit = (e: FormEvent) => { e.preventDefault(); void f.submit(v); };

  if (f.status === 'sent') {
    return (
      <div role="status" className="rounded-xl border border-gold/50 bg-[#FBF7EE] p-8 text-center sm:p-10">
        <CheckCircle2 aria-hidden="true" className="mx-auto text-gold-700" size={44} strokeWidth={1.5} />
        <h2 className="mt-4 font-serif text-2xl font-semibold text-navy">Your request has been sent</h2>
        <p className="mx-auto mt-3 max-w-md text-ink/80">Thank you. Your request was delivered to PrimeEntry Consult. <strong>This is a request, not a confirmed booking.</strong> We will reply by {v.contactMethod === 'whatsapp' ? 'WhatsApp or email' : 'email'} to confirm a time or suggest an alternative. {site.responseInfo}</p>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink/70">Please do not send passports, immigration forms, SSNs or bank records. We will arrange a suitable channel once scope is agreed.</p>
        <Button className="mt-6" variant="secondary" onClick={() => { f.reset(); setV({ ...v, description: '', consent: false }); }}>Send another request</Button>
      </div>
    );
  }
  const e = f.errors;
  return (
    <form onSubmit={onSubmit} noValidate aria-describedby="consult-note" className="relative space-y-6 rounded-xl border border-navy/10 bg-white p-6 shadow-card sm:p-9">
      <ErrorSummary innerRef={f.summary} errors={e} message={f.message} labels={labels} />
      <p id="consult-note" className="rounded-md bg-paper px-4 py-3 text-sm text-ink/80"><strong>Please do not include</strong> passport numbers, immigration forms, Social Security numbers, bank or card details. Fields marked * are required.</p>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Full name" required autoComplete="name" value={v.name} onChange={(x) => set('name', x.target.value)} error={e.name} maxLength={LIMITS.name} />
        <TextField label="Email address" required type="email" autoComplete="email" inputMode="email" value={v.email} onChange={(x) => set('email', x.target.value)} error={e.email} maxLength={LIMITS.email} />
      </div>
      <SelectField label="Service of interest" required value={v.service} onChange={(x) => set('service', x.target.value)} error={e.service} options={SERVICE_OPTIONS} placeholder="Select a service" />
      <TextArea label="Brief project description" required rows={5} value={v.description} onChange={(x) => set('description', x.target.value)} error={e.description} maxLength={LIMITS.description}
        hint={`What would you like help with? ${v.description.length}/${LIMITS.description} characters.`} />
      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-navy">Preferred contact method <span className="sr-only">(required)</span></legend>
        <div className="flex flex-wrap gap-6">
          {(['email', 'whatsapp'] as const).map((m) => (
            <label key={m} className="flex cursor-pointer items-center gap-2.5 text-sm text-ink/90">
              <input type="radio" name="contactMethod" value={m} checked={v.contactMethod === m} onChange={() => set('contactMethod', m)} className="h-5 w-5 border-navy/40 text-gold-600 focus:ring-gold-500" />
              {m === 'email' ? 'Email' : 'WhatsApp'}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-6 sm:grid-cols-3">
        <TextField label="Preferred date" required type="date" min={today} max={max} value={v.date} onChange={(x) => set('date', x.target.value)} error={e.date} />
        <TextField label="Preferred time" required type="time" value={v.time} onChange={(x) => set('time', x.target.value)} error={e.time} />
        <SelectField label="Your time zone" required value={v.timezone} onChange={(x) => set('timezone', x.target.value)} error={e.timezone} options={list} />
      </div>
      <Honeypot value={f.hp} onChange={f.setHp} />
      <CheckField checked={v.consent} onChange={(x) => set('consent', x.target.checked)} error={e.consent}>
        I have read the <Link to="/privacy-policy" className="font-semibold text-gold-700 underline">Privacy Policy</Link> and understand that this form sends a consultation <em>request</em>, which is not confirmed until PrimeEntry Consult replies in writing.
      </CheckField>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" arrow={f.status !== 'submitting'} disabled={f.status === 'submitting'}>{f.status === 'submitting' ? <><Loader2 aria-hidden="true" className="animate-spin" size={18} /> Sending&hellip;</> : 'Send consultation request'}</Button>
        {site.bookingUrl && <a className="link-arrow text-sm" href={site.bookingUrl} target="_blank" rel="noopener noreferrer">Or pick a slot on our booking page &rarr;</a>}
      </div>
    </form>
  );
}

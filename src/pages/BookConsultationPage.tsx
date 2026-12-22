import { useSearchParams } from 'react-router-dom';
import { CalendarClock, Mail, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { ConsultationForm } from '../components/forms/ConsultationForm';
import { LegalNotice } from '../components/ui/Notice';
import { SERVICE_OPTIONS } from '../lib/validation';
import { getService } from '../data/services';
import { site } from '../data/site';
import { usePageSeo } from '../hooks/usePageSeo';

export default function BookConsultationPage() {
  usePageSeo('/book-consultation');
  const [params] = useSearchParams();
  const q = params.get('service') ?? '';
  const fromSlug = getService(q)?.shortName ?? q;
  const match = (SERVICE_OPTIONS as readonly string[]).find((o) => o.toLowerCase() === fromSlug.toLowerCase() || o.toLowerCase().startsWith(fromSlug.toLowerCase()) && fromSlug.length > 3) ?? '';
  return (
    <>
      <PageHero crumbs={[{ label: 'Book a consultation' }]} eyebrow="Consultation" title="Request a consultation" intro="Tell us about your project and preferred time. We will reply to confirm a slot or suggest an alternative." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="space-y-6 lg:col-span-4" aria-label="How consultation requests work">
            {[{ i: CalendarClock, t: 'This is a request', d: 'Submitting the form does not book a slot. Your time is confirmed only when we reply to you in writing.' },
              { i: Mail, t: 'We reply personally', d: site.responseInfo }, { i: ShieldCheck, t: 'Keep it non-sensitive', d: 'Please do not include passport numbers, immigration forms, SSNs or bank details. We reject obvious sensitive patterns and will arrange a secure exchange later.' }].map(({ i: I, t, d }) => (
              <div key={t} className="flex gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-gold-300"><I aria-hidden="true" size={22} strokeWidth={1.6} /></span><div><h2 className="font-serif text-lg font-semibold text-navy">{t}</h2><p className="mt-1 text-sm leading-relaxed text-ink/75">{d}</p></div></div>))}
            <div className="rounded-xl border border-navy/10 bg-paper p-5 text-sm text-ink/80">Prefer to talk first? <a className="font-semibold text-gold-700 underline" href={site.whatsapp.url} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a> or email <a className="font-semibold text-gold-700 underline" href={`mailto:${site.email}`}>{site.email}</a>.</div>
          </aside>
          <div className="lg:col-span-8"><ConsultationForm defaultService={match} /></div>
        </div>
        <LegalNotice variant="service" className="mt-14" />
      </Section>
    </>
  );
}

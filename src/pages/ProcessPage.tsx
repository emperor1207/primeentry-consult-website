import { Ban, Check } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section, SectionHeading } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';
import { ProcessSteps } from '../components/sections/ProcessSteps';
import { CtaBand } from '../components/ui/CtaBand';
import { LegalNotice } from '../components/ui/Notice';
import { usePageSeo } from '../hooks/usePageSeo';

export default function ProcessPage() {
  usePageSeo('/process');
  return (
    <>
      <PageHero crumbs={[{ label: 'Our process' }]} eyebrow="Our process" title="A clear, careful process from request to delivery" intro="Every engagement follows the same six steps, so you always know what happens next, what we need from you and what we will deliver." />
      <Section><h2 className="sr-only">The six steps</h2><ProcessSteps detailed /></Section>
      <Section tone="paper" labelledBy="expect-t">
        <SectionHeading id="expect-t" eyebrow="What to expect" title="You stay in control of every fact" />
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal><div className="card h-full p-8"><h3 className="font-serif text-2xl font-semibold text-navy">What we will ask of you</h3><ul className="mt-5 space-y-3">{['Accurate, complete information about your background or business', 'Timely review and written feedback on each draft', 'Confirmation that every factual statement is correct', 'Your own legal advice or attorney review for immigration filings'].map((t) => <li key={t} className="flex gap-3 text-ink/85"><Check aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-gold-700" strokeWidth={2.5} />{t}</li>)}</ul></div></Reveal>
          <Reveal delay={100}><div className="card h-full p-8"><h3 className="font-serif text-2xl font-semibold text-navy">What we will never ask for through the website</h3><ul className="mt-5 space-y-3">{['Passport numbers or copies', 'Immigration forms or receipt numbers', 'Social Security numbers', 'Bank, card or account details'].map((t) => <li key={t} className="flex gap-3 text-ink/85"><Ban aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-navy/60" />{t}</li>)}</ul><p className="mt-5 text-sm text-ink/70">When source documents are needed, we agree a suitable exchange method with you after scope is confirmed.</p></div></Reveal>
        </div>
        <LegalNotice className="mt-10" />
      </Section>
      <CtaBand />
    </>
  );
}

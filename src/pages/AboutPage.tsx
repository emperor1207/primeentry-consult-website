import { Compass, Eye, Gem, Lock, Scale, ShieldCheck, Sparkles, Target } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section, SectionHeading } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';
import { StatsDashboard } from '../components/sections/StatsDashboard';
import { CtaBand } from '../components/ui/CtaBand';
import { LegalNotice } from '../components/ui/Notice';
import { usePageSeo } from '../hooks/usePageSeo';

const values = [
  { i: ShieldCheck, t: 'Accuracy', d: 'Every statement should be traceable to a record you supplied.' },
  { i: Scale, t: 'Integrity', d: 'We never invent facts, credentials or figures, and we are honest about our limits.' },
  { i: Lock, t: 'Confidentiality', d: 'Client information is used only to deliver the agreed work.' },
  { i: Sparkles, t: 'Clarity', d: 'Plain, well-structured writing that a reviewer can follow quickly.' },
  { i: Gem, t: 'Professionalism', d: 'Consistent standards of structure, tone and presentation.' },
  { i: Compass, t: 'Respect for boundaries', d: 'We stay in our lane. Legal advice belongs to licensed attorneys.' },
];

export default function AboutPage() {
  usePageSeo('/about');
  return (
    <>
      <PageHero crumbs={[{ label: 'About us' }]} eyebrow="About PrimeEntry Consult" title="Independent documentation consulting, built on accuracy and discretion"
        intro="PrimeEntry Consult is an independent U.S. immigration document preparation, documentation consulting, business plan writing and business plan consulting brand." />
      <Section labelledBy="intro-t">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal><h2 id="intro-t" className="h-section">Who we are</h2><div className="gold-rule mt-5" aria-hidden="true" />
            <p className="lead mt-6">We help professionals, investors and entrepreneurs present their records and business ideas in clear, accurate and professionally organized documents.</p>
            <p className="mt-4 leading-relaxed text-ink/80">Our work includes narratives and statements, business and professional plans, five-year financial projections, market research, exhibit indexes and evidence inventories. We are not a law firm and we do not act as attorneys. We do not provide legal advice, legal strategy or eligibility determinations, and we do not represent clients before any agency.</p></Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal delay={80}><div className="card h-full p-7"><Target aria-hidden="true" className="text-gold-700" size={28} strokeWidth={1.5} /><h3 className="mt-4 font-serif text-xl font-semibold text-navy">Our mission</h3><p className="mt-2 text-ink/75">To help clients communicate their professional and business stories with clarity, accuracy and professionalism through well-organized documentation.</p></div></Reveal>
            <Reveal delay={160}><div className="card h-full p-7"><Eye aria-hidden="true" className="text-gold-700" size={28} strokeWidth={1.5} /><h3 className="mt-4 font-serif text-xl font-semibold text-navy">Our vision</h3><p className="mt-2 text-ink/75">To be a trusted international name for ethical, high-quality documentation and business plan consulting.</p></div></Reveal>
          </div>
        </div>
      </Section>
      <Section tone="paper" labelledBy="values-t">
        <SectionHeading id="values-t" eyebrow="Core values" title="The principles behind every document" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (<li key={v.t}><Reveal delay={(i % 3) * 70} className="h-full"><div className="card h-full p-7"><v.i aria-hidden="true" className="text-gold-700" size={28} strokeWidth={1.5} /><h3 className="mt-4 font-serif text-xl font-semibold text-navy">{v.t}</h3><p className="mt-2 text-ink/75">{v.d}</p></div></Reveal></li>))}
        </ul>
      </Section>
      <Section labelledBy="phil-t">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading id="phil-t" eyebrow="How we think" title="Our philosophy and approach" /></div>
          <div className="space-y-8 lg:col-span-8">
            {[
              ['Our philosophy', 'Your documents tell a story that someone else must understand quickly. We believe the strongest documents are specific, honest and well organized, not inflated. We would rather present a modest, accurate record than an impressive but unsupported one.'],
              ['Our approach to documentation', 'We begin by understanding your background or business in depth. We then build a structure, write from your verified facts, flag gaps and inconsistencies, and iterate with you. Exhibits are numbered and indexed so every claim can be found and checked.'],
              ['Commitment to accuracy', 'We do not fabricate or embellish. Where information is missing we ask. Where statements conflict we raise it. Support letters and expert opinions are drafted only for signers to review, edit and confirm in their own judgment.'],
              ['Commitment to professionalism', 'Consistent formatting, clear timelines, written scope and prompt, courteous communication. We respect your time and the seriousness of what these documents are for.'],
              ['Client confidentiality', 'We treat your matter as confidential. Our public forms never collect passports, immigration forms, SSNs or bank records. After scope is agreed, we arrange an appropriate way to exchange source documents.'],
            ].map(([h, p], i) => (<Reveal key={h} delay={i * 50}><h3 className="font-serif text-2xl font-semibold text-navy">{h}</h3><p className="mt-2 leading-relaxed text-ink/80">{p}</p></Reveal>))}
          </div>
        </div>
      </Section>
      <StatsDashboard compact />
      <Section labelledBy="exp-t">
        <SectionHeading id="exp-t" eyebrow="Experience" title="What our experience covers" intro="Our portfolio spans a range of document types and visa categories. We describe it factually, without claims we cannot document." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {['Petition and support letter drafting', 'Proposed endeavor and personal statements', 'Business plans and five-year financial projections', 'Expert-opinion and recommendation letter drafts for signer review', 'Exhibit indexes and evidence-to-claims mapping', 'RFE and NOID supporting documentation and exhibit assembly'].map((t) => (
            <li key={t} className="card flex items-center gap-3 p-5 text-ink/85"><span className="h-2 w-2 shrink-0 rounded-full bg-gold" aria-hidden="true" />{t}</li>))}
        </ul>
        <LegalNotice className="mt-10" />
      </Section>
      <CtaBand />
    </>
  );
}
